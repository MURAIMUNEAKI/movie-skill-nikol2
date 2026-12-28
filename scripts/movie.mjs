import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import {bundle} from '@remotion/bundler'
import {renderMedia,renderStill,selectComposition} from '@remotion/renderer'
import {createProject,buildProject} from './project.mjs'
import {validPose,portraitPath,variants} from '../src/poses.js'
const root=fileURLToPath(new URL('..',import.meta.url))
process.chdir(root)
const [cmd='check',arg=cmd==='check'?'all':'02']=process.argv.slice(2)
if(!/^[a-z0-9_-]+$/i.test(arg))throw Error('章番号か半角英数字の案件名を指定してください')
const id=/^\d+$/.test(arg)?arg.padStart(2,'0'):arg
const read=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''))
const write=(f,t)=>fs.writeFileSync(f,t)
const stamp=f=>new Date(Math.round(f*1000/30)).toISOString().slice(11,23).replace('.',',')
function validate(p){
 assert(p.fps===30&&p.shots.length>0&&p.thumb&&p.objectives.length)
 if(p.layout!=='first')assert(validPose(p.thumb.face)&&fs.existsSync('public/'+portraitPath(p.thumb.face)),'サムネイルのポーズを確認')
 let end=0
 for(const [i,s] of p.shots.entries()){
  const n=Number(s.pose.slice(1))
  assert(s.from===end&&s.idx===i&&s.pose==='p'+n&&validPose(n)&&fs.existsSync('public/'+portraitPath(n)),s.id)
  assert(fs.existsSync('public/'+s.audio),'音声がありません '+s.id)
  assert.equal(s.narration,s.captions.map(c=>c.text).join(''),s.id)
  if(p.layout!=='first'){
   assert(s.visual.a&&s.visual.b&&s.visual.heading,s.id)
   assert(!/[？?]|正解は|第[0-9]+問/.test(s.narration+s.visual.a+s.visual.b+s.visual.heading),s.id)
  }
  for(const c of s.captions)assert(c.text.length<=24&&c.start>=0&&c.end<=s.durationInFrames&&c.end-c.start>=18,c.text)
  end+=s.durationInFrames
 }
 assert.equal(end,p.totalFrames)
 for(const g of p.objectives)assert(g.evidence&&p.shots.some(s=>s.goal===g.id),'未対応 '+g.id)
 for(const a of p.sfx)assert(fs.existsSync('public/'+a.src),a.src)
 console.log(p.title,p.shots.length+'場面',p.objectives.length+'項目',p.totalFrames+' frames')
}
function exportText(p,dir){
 const list=p.shots.flatMap(s=>s.captions.map(c=>[s.from+c.start,s.from+c.end,c.text]))
 write(dir+'/captions.srt',list.map(([a,b,t],i)=>(i+1)+'\n'+stamp(a)+' --> '+stamp(b)+'\n'+t+'\n').join('\n'))
 const lines=p.shots.map(s=>stamp(s.from).slice(3,8)+'　'+s.narration)
 write(dir+'/script.md',['# '+p.title,...lines].join('\n\n'))
 const check=p.objectives.map(g=>{const s=p.shots.find(c=>c.goal===g.id);return '## '+g.id+'　'+stamp(s.from).slice(3,8)+'\n\n教材　'+g.evidence+'\n\nナレーション　'+s.narration})
 write(dir+'/alignment.md',['# 教材との照合用　'+p.title,...check].join('\n\n'))
 write(dir+'/publish.md',[p.title,p.description,...p.sources.map(s=>s.title+'\n'+s.url),'背景の一部にAI生成画像を使用し、合成音声で解説しています。'].filter(Boolean).join('\n\n'))
}
if(cmd==='init'){createProject(id,process.argv[4]===undefined?undefined:Number(process.argv[4]));process.exit(0)}
if(!['check','voice','render','draft','preview','covers'].includes(cmd))throw Error(cmd)
if(cmd==='voice'&&/^\d+$|^all$/.test(id))throw Error('voice は新規案件用です')
if(cmd==='check')for(const {face} of variants){
 const png=fs.readFileSync('public/'+portraitPath(face))
 assert(png.toString('ascii',1,4)==='PNG' && png[25]===6 && png.readUInt32BE(16)===png.readUInt32BE(20),'正方形のRGBA画像を確認 '+face)
}
const browserExecutable=process.env.NIKOL_BROWSER||undefined
let serveUrl
function coverProps(k){
 if(/^\d+$/.test(k)){
  const p=read('examples/'+k+'.json')
  if(p.layout==='first'){
   const [line1,line2]=p.thumb.heading.split('\n')
   return {thumb:{chapter:1,series:p.thumb.band,topic:p.thumb.hook,line1,line2,face:4}}
  }
  return {thumb:p.thumb}
 }
 const d=read('work/'+k+'/lesson.json')
 return {thumb:{...d.thumbnail,chapter:d.chapter,series:d.series,topic:d.title.replace(/^第\d+章\s*/,'')}}
}
for(const k of id==='all'?Array.from({length:10},(_,i)=>String(i+1).padStart(2,'0')):[id]){
 const covers=cmd==='covers'
 const p=covers?coverProps(k):/^\d+$/.test(k)?read('examples/'+k+'.json'):await buildProject(k,cmd==='voice')
 if(!covers)validate(p)
 if(cmd==='check')continue
 const dir='out/'+k
 fs.mkdirSync(dir,{recursive:true})
 if(!covers){
  exportText(p,dir)
  write(dir+'/timeline.json',JSON.stringify(p,null,2))
 }
 if(cmd==='voice')continue
 serveUrl??=await bundle({entryPoint:path.resolve('src/index.jsx'),publicDir:path.resolve('public')})
 const select=(id,props)=>selectComposition({browserExecutable,serveUrl,id,inputProps:props,timeoutInMilliseconds:120000})
 async function still(name,id,frame=0,props=p){
  const composition=await select(id,props)
  await renderStill({browserExecutable,serveUrl,composition,inputProps:props,frame,output:path.resolve(dir,name+'.png'),timeoutInMilliseconds:120000})
 }
 if(covers){
  const face=process.argv[4]===undefined?p.thumb.face:Number(process.argv[4])
  assert(validPose(face),'ポーズ番号を確認してください')
  const props={thumb:{...p.thumb,face}}
  await still('poses','PoseSheet',0,props)
  await still('wide-'+face,'Thumbnail',0,props)
  await still('short-'+face,'ShortCover',0,{...props,vertical:true})
  console.log(dir+' ポーズ比較と縦横サムネイル '+face)
  continue
 }
 await still('thumbnail','Thumbnail')
 if(p.layout!=='first')await still('thumbnail-short','ShortCover',0,{...p,vertical:true})
 await still('cover','Lesson',Math.min(40,p.shots[0].durationInFrames-1),{...p,hideCaptions:true})
 await still('contact','Overview')
 if(cmd!=='preview'){
  const draft=cmd==='draft',composition=await select('Lesson',p)
  await renderMedia({browserExecutable,serveUrl,composition,inputProps:p,codec:'h264',scale:draft?.5:1,crf:draft?28:18,x264Preset:'veryfast',audioBitrate:'192k',concurrency:Number(process.env.NIKOL_JOBS||4),timeoutInMilliseconds:120000,outputLocation:path.resolve(dir,draft?'draft.mp4':'chapter-'+k+'.mp4')})
 }
 console.log('完成 '+dir)
}
