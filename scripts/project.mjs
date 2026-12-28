import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {validPose, variants} from '../src/poses.js'
const load=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''))
const file=k=>'work/'+k+'/lesson.json'
// Pick the least recently used new pose only when starting a project.
// Rebuilding an existing one always uses its stored face.
function nextFace(){
 const last = new Map()
 if(fs.existsSync('work')) for(const entry of fs.readdirSync('work',{withFileTypes:true})){
  const f=file(entry.name)
  if(!entry.isDirectory() || !fs.existsSync(f)) continue
  try {
   const face=load(f).thumbnail?.face
   last.set(face,Math.max(last.get(face)||0,fs.statSync(f).mtimeMs))
  } catch (error) {
   if(!(error instanceof SyntaxError)) throw error
  }
 }
 return [...variants].sort((a,b)=>(last.get(a.face)||0)-(last.get(b.face)||0))[0].face
}
export function createProject(k,face=nextFace()){
 assert(validPose(face),'ポーズ番号を確認してください')
 if(/^\d+$|^all$/.test(k))throw Error('案件名は英字で始めてください')
 const x=load('examples/02.json')
 const {series,title,objectives,sources,description}=x
 const template={series,title,chapter:2,background:'',thumbnail:{line1:x.thumb.line1,line2:x.thumb.line2,face},objectives,sources,description,readings:{QR:'キューアール'},shots:x.shots.map(s=>{
  const {kind,icon,heading,a,b}=s.visual
  return {kind,icon,heading,a,b,pose:+s.pose.slice(1),goal:s.goal,lines:s.captions.map(c=>c.text)}
 })}
 fs.mkdirSync('work/'+k,{recursive:true})
 fs.writeFileSync(file(k),JSON.stringify(template,null,2)+'\n',{flag:'wx'})
 console.log(file(k))
}
function ffmpeg(){
 if(process.env.FFMPEG_BIN)return process.env.FFMPEG_BIN
 const dir=fs.readdirSync('node_modules/@remotion').find(d=>d.startsWith('compositor-'+process.platform+'-'+process.arch))
 if(!dir)throw Error('FFMPEG_BIN に ffmpeg の実行ファイルを指定してください')
 return path.resolve('node_modules/@remotion',dir,process.platform==='win32'?'ffmpeg.exe':'ffmpeg')
}
async function speak(text,where){
 const {MsEdgeTTS,OUTPUT_FORMAT}=await import('msedge-tts')
 const client=new MsEdgeTTS({connectionTimeoutMs:15000,synthesisTimeoutMs:60000})
 const tmp=fs.mkdtempSync(path.resolve('work','voice-'))
 try{
  await client.setMetadata('ja-JP-NanamiNeural',OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3)
  const {audioFilePath}=await client.toFile(tmp,text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),{rate:'+6%'})
  const data=execFileSync(ffmpeg(),['-v','error','-i',audioFilePath,'-vn','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-ar','48000','-ac','1','-c:a','pcm_s16le','-f','wav','-'],{maxBuffer:16000000,windowsHide:true})
  fs.writeFileSync(where,data)
 }finally{client.close();fs.rmSync(tmp,{recursive:true,force:true})}
}
export async function buildProject(k,allowSpeech){
 const d=load(file(k)),shots=[],sfx=[]
 assert(d.series.length<=10&&d.series.length>0&&Number.isInteger(d.chapter)&&d.chapter>=1&&d.chapter<=99)
 assert(d.shots.length>=3&&d.shots[0].kind==='open'&&d.shots.at(-1).kind==='finish')
 assert(d.objectives.length>0&&new Set(d.objectives.map(o=>o.id)).size===d.objectives.length)
 const art=d.background||''
 if(art)assert(/^assets\/[a-z0-9_-]+\.(png|jpg|webp)$/i.test(art)&&fs.existsSync('public/'+art),'背景ファイルの指定を確認してください')
 for(const g of d.objectives)assert(g.evidence&&d.shots.some(s=>s.goal===g.id),'未対応 '+g.id)
 assert(validPose(d.thumbnail.face)&&d.thumbnail.line1&&d.thumbnail.line2)
 for(const s of d.shots){
  assert(validPose(s.pose)&&s.heading&&s.a&&s.b&&s.lines.length>0&&s.lines.every(l=>l.length>0&&l.length<=24),'ポーズ・見出し・字幕を確認 '+s.heading)
  assert(!/[?？]|正解は|第[0-9]+問/.test(s.lines.join('')+s.heading+s.a+s.b),s.heading)
 }
 const base='audio/custom/'+k
 fs.mkdirSync('public/'+base,{recursive:true})
 let from=0
 for(const [idx,s] of d.shots.entries()){
  let narration=s.lines.join(''),speech=narration
  for(const [a,b] of Object.entries(d.readings||{}))speech=speech.replaceAll(a,b)
  const digest=createHash('sha256').update(speech).digest('hex').slice(0,16)
  const audio=base+'/'+digest+'.wav',wav='public/'+audio
  if(!fs.existsSync(wav)){
   if(!allowSpeech)throw Error('新しい音声が必要です。npm run voice -- '+k)
   await speak(speech,wav)
  }
  const bytes=fs.readFileSync(wav),start=bytes.indexOf('data')
  assert(start>=0&&bytes.readUInt32LE(24)===48000&&bytes.readUInt16LE(22)===1)
  const dur=Math.ceil((bytes.length-start-8)/3200)
  let at=6,len=0
  const captions=s.lines.map((text,i)=>{const begin=at;len+=text.length;at=6+Math.round(dur*len/narration.length);return {text,start:begin,end:at}})
  const {kind,heading,a,b,icon}=s,chapter=d.chapter
  const visual={chapter,topic:d.title.replace(/^第\d+章\s*/,''),series:d.series,kind,heading,a,b,icon,ai:['open','place','photo'].includes(kind),background:art}
  const durationInFrames=dur+20
  shots.push({id:'shot'+idx,idx,from,durationInFrames,pose:'p'+s.pose,visual,goal:s.goal,narration,captions,audio,audioOffset:6})
  sfx.push({from:from+3,src:'audio/sfx/'+(idx===0?'impact':kind==='finish'?'sparkle':'whoosh')+'.wav',volume:.32})
  from+=durationInFrames
 }
 return {title:d.title,series:d.series,description:d.description,objectives:d.objectives,sources:d.sources||[],fps:30,layout:'lesson',shots,totalFrames:from,sfx,thumb:{...d.thumbnail,chapter:d.chapter,topic:shots[0].visual.topic,background:art,series:d.series}}
}
