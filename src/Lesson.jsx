import React from 'react'
import {variantFor,portraitPath} from './poses.js'
import clips from './clips.json'
import {AbsoluteFill as Full, Sequence, Img, Html5Audio, staticFile, useCurrentFrame} from 'remotion'
const ink='#192f50', mint='#b5f1dc', yellow='#ffe26a',teal='#006e64',white='#fffefa',coral='#ff7655', blue='#b9ddff'
const font='"Noto Sans JP Bundled",sans-serif'
const pos=(left,top,width,height)=>({position:'absolute',left,top,width,height})
const center={display:'flex',alignItems:'center',justifyContent:'center'}
const box=(bg=white,r=34)=>({background:bg,border:'6px solid '+ink,borderRadius:r,boxShadow:'0 11px 0 '+ink,boxSizing:'border-box'})
const cl=t=>Math.max(0,Math.min(1,t)),ease=t=>1-Math.pow(1-cl(t),3),mix=(a,b,t)=>a+(b-a)*t
function enter(f,d=0,dy=50,turn=0){const q=cl((f-d)/16),z=ease(q),s=Math.sin(q*Math.PI)
return {opacity:cl(q*3),transform:'translateY('+dy*(1-z)+'px) rotate('+(turn+3*(1-z))+'deg) scale('+(0.83+z*.17+.07*s)+')'}}
function Label({f,d=0,x,y,w,h=112,size=58,bg=white,color=ink,r=30,turn=0,children}){
return <div style={{...pos(x,y,w,h),...center,...box(bg,r),...enter(f,d,65,turn),color,fontSize:size,whiteSpace:'pre',lineHeight:1.24,textAlign:'center',fontWeight:900,letterSpacing:'-.025em'}}>{children}</div>}
const art=["<g transform=\"rotate(-9 40 40)\"><rect x=\"13\" y=\"9\" width=\"51\" height=\"62\" rx=\"7\" fill=\"#638df7\"/><rect x=\"18\" y=\"15\" width=\"41\" height=\"45\" rx=\"3\" fill=\"#e4fcff\"/><path d=\"M35 65h7M24 27l6-6m-5 16 15-15\"/><path fill=\"#ffcd5f\" d=\"M52 37l16 7q0 17-16 22-16-5-16-22z\"/><path d=\"m46 50 5 5 8-10\"/></g>","<g transform=\"rotate(8 40 40)\"><path d=\"M24 38V24a16 16 0 1 1 32 0v13h-8V24a8 8 0 1 0-16 0v14z\" fill=\"#fff\"/><rect x=\"14\" y=\"32\" width=\"52\" height=\"37\" rx=\"9\" fill=\"#ffd663\"/><path fill=\"#233957\" d=\"M38 52a5 5 0 1 1 4 0l2 7h-8z\"/><path d=\"M21 44v-4h6\" stroke=\"white\"/></g>","<path d=\"M13 52Q6 51 6 42V23Q6 12 17 12H50Q60 12 60 23V41Q60 52 50 52H31L15 63Z\" fill=\"#66dfc4\"/><path d=\"M21 26H42M21 36H33\"/><path d=\"M67 62Q73 61 73 54V42Q73 34 64 34H45Q36 34 36 43V54Q36 62 45 62H55L67 70Z\" fill=\"white\"/><path d=\"M48 48h.5m6.5 0h.5m6.5 0h.5\" stroke-width=\"4\"/>","<g transform=\"rotate(-8 40 40)\"><rect x=\"8\" y=\"17\" width=\"60\" height=\"46\" rx=\"6\" fill=\"#9fbfff\"/><path d=\"M10 21l23 21q5 4 10 0l23-21\" fill=\"white\"/><path d=\"M11 60l16-17M65 60 49 43\"/><circle cx=\"59\" cy=\"24\" r=\"15\" fill=\"#ff957b\"/><path d=\"M59 17v8m0 6v.5\" stroke-width=\"4\"/></g>","<path d=\"M34 14q6-10 12 0l27 46q4 8-6 8H13Q3 68 7 60Z\" fill=\"#ffcf60\"/><path d=\"M40 31v15m0 10v.5\" stroke-width=\"6\"/><path d=\"M11 16l7 7m44 1 7-8M15 56l10-17\" stroke-width=\"4\"/>","<path fill=\"#98c2ff\" d=\"M20 56a15 15 0 0 1 0-30 21 21 0 0 1 40 3 14 14 0 0 1 1 27Z\"/><path fill=\"#fff\" d=\"M33 67V47H23L40 30l17 17H47v20Z\"/><path d=\"M29 25q3-6 10-6\" stroke=\"#fff\"/>","<g transform=\"rotate(8 40 40)\"><path fill=\"#b8a1fc\" d=\"M16 25h7l5-9h23l5 9h9q7 0 7 7v25q0 8-8 8H16q-8 0-8-8V33q0-8 8-8Z\"/><circle cx=\"40\" cy=\"44\" r=\"15\" fill=\"#fff\"/><circle cx=\"40\" cy=\"44\" r=\"9\" fill=\"#75dfda\"/><path d=\"M59 34h5M36 42l3-3\"/></g>","<g transform=\"rotate(-9 40 40)\"><path d=\"M7 51Q10 16 26 21L40 24 54 21Q70 16 73 51Q75 74 60 61L49 51H31L20 62Q3 73 7 51Z\" fill=\"#ff9980\"/><path d=\"M19 37h14M26 30v14\" stroke-width=\"5\"/><circle cx=\"52\" cy=\"41\" r=\"4\" fill=\"white\"/><circle cx=\"61\" cy=\"33\" r=\"4\" fill=\"#ffda72\"/></g>","<g transform=\"rotate(-6 40 40)\"><path d=\"M10 48V24Q10 13 22 13H58Q70 13 70 24V48Q70 58 58 58H38L22 70V58Q10 58 10 48Z\" fill=\"#fff\"/><path fill=\"#ff8d93\" d=\"M40 50Q15 34 26 25Q33 19 40 28Q47 19 54 25Q65 34 40 50Z\"/></g>","<g transform=\"rotate(14 40 40)\"><circle cx=\"40\" cy=\"40\" r=\"31\" fill=\"#ff8e76\"/><path d=\"M29 11Q40 7 51 11L46 30H34ZM29 69Q40 73 51 69L46 50H34ZM11 29Q7 40 11 51L30 46V34ZM69 29Q73 40 69 51L50 46V34Z\" fill=\"white\"/><circle cx=\"40\" cy=\"40\" r=\"14\" fill=\"#99e8dd\"/></g>"]
const portraitURL=n=>staticFile(portraitPath(n))
function Girl({n,f,x,y,w,angle=0,start=0,shock=false,stand=false}){
let a=f-start,z=ease(a/18),bounce=Math.sin(Math.PI*cl(a/20)),tilt=angle+Math.sin(a/19)*2+(shock?Math.sin(a*.92)*5*(1-cl(a/45)):0)
 if(stand){
 const size=w*1.39,dy=n===5?Math.max(0,Math.sin((a-3)*Math.PI/32))*64:0
 const slide=(1-z)*200,step=(1-ease(a/60))*Math.abs(Math.sin(a/5))*26
 return <div style={{...pos(x+w/2-size/2+slide,885-size,size,size),opacity:cl(a/6)}}>
 <div style={{...pos('25%','92%','50%','6%'),borderRadius:'50%',background:'#12294338',transform:'scale('+(1-dy/150)+')'}}/>
 <div style={{...pos(0,0,'100%','100%'),filter:'drop-shadow(0 7px 1px #192f5088)',transformOrigin:'50% 90%',transform:'translateY('+(-dy-step-bounce*41)+'px) rotate('+(Math.sin(a/17)*1.9+6*(1-z))+'deg) scale('+(1+.009*Math.cos(a/7))+')'}}>
 <Img src={portraitURL(n)} style={{...pos(0,0,'100%','100%'),clipPath:clips[n-1]}}/>
 </div></div>
 }
return <div style={{...pos(x,y+Math.sin(a/8)*6+130*(1-z)-28*bounce,w,w),opacity:cl(a/7),transform:'rotate('+tilt+'deg) scale('+(0.72+.28*z+.13*bounce)+')'}}>
<div style={{...pos(0,0,w,w),...box(yellow,'50%'),padding:13,background:yellow,boxShadow:'0 16px 0 '+ink}}>
<div style={{position:'relative',background:white,overflow:'hidden',height:'100%',borderRadius:'50%',border:'4px solid '+ink}}>
<Img src={portraitURL(n)} style={{...(variantFor(n)?pos('-13%','0%','126%','126%'):pos('-27%','-1%','154%','154%')),objectFit:'contain',transform:'translateY('+Math.cos(a/12)*5+'px)'}}/>
</div></div>
{[0,1,2].map(i=><div key={i} style={{...pos(-w*(.07-i*.07),w*(.20-i*.09),w*.122,18),background:i===1?coral:yellow,border:'4px solid '+ink,borderRadius:20,transform:'rotate('+(31+i*16)+'deg) scale('+(1+Math.sin(a/5+i)*.12)+')'}}/>)}</div>}
const Check=({x,y,f,d=0,w=88})=><svg viewBox="0 0 100 100" style={{...pos(x,y,w,w),...enter(f,d)}}><circle cx="50" cy="50" r="46" fill="#097969" stroke={ink} strokeWidth="5"/><path d="M23 50L43 70L78 31" fill="none" stroke="white" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="88" strokeDashoffset={88*(1-ease((f-d-4)/16))}/></svg>
function Padlock({f,d,x,y,w=268}){let a=cl((f-d)/14)
return <svg style={{...pos(x,y,w,w),...enter(f,d-20,30)}} viewBox="0 0 220 220" stroke={ink} strokeWidth="10" strokeLinejoin="round">
<path d="M58 126V87a52 52 0 0 1 104 0v40" fill="none" strokeWidth="32" transform={'translate(0 '+(-22*(1-a))+')'}/>
<path d="M58 126V87a52 52 0 0 1 104 0v40" fill="none" stroke="#c6dbea" strokeWidth="15" transform={'translate(0 '+(-22*(1-a))+')'}/>
<rect x="25" y="94" width="170" height="112" rx="24" fill={yellow}/><circle cx="110" cy="142" r="13" fill={ink}/><path d="M110 152v22" strokeWidth="18" strokeLinecap="round"/>
{[0,1,2].map(i=><path key={i} d="M190 79l24 -8" transform={'rotate('+(-30*i)+' 110 103)'} stroke={coral} opacity={Math.sin(a*Math.PI)}/>)}</svg>}
function Tablet({f,x,y,d=0,w=550,children,screen=blue}){
return <div style={{...pos(x,y,w,w*.68),...enter(f,d),...box(ink,38),padding:19,boxShadow:'0 13px 0 #6d8caa'}}>
<div style={{background:screen,height:'100%',borderRadius:17,position:'relative',overflow:'hidden',...center}}>{children}</div></div>}
function Stars({f}){return <Full>{Array.from({length:16},(_,i)=>{
const s=22+(i%4)*9,a=i*4.8+f/65
return <div key={i} style={{...pos(62+((i*397)%1770),155+((i*197)%700)+Math.sin(a)*30,s,s),background:[yellow,'#fff',coral,'#36cfb2'][i%4],transform:'rotate('+(a*35)+'deg)',clipPath:'polygon(50% 0,64% 36%,100% 50%,64% 64%,50% 100%,36% 64%,0 50%,36% 36%,50% 0)'}}/>})}</Full>}
function Photo({id,t,bg}){if(bg)return <Full style={{overflow:"hidden"}}><Img src={staticFile(bg)} style={{width:"100%",height:"100%",objectFit:"cover",transform:"scale("+(1+.08*t)+")"}}/></Full>;
const panel=(id>=2&&id<=10)?id-2:0
const row=Math.floor(panel/3), col=panel%3
return <Full style={{overflow:'hidden'}}><Full style={{transform:'scale('+(1.04+.09*t)+')'}}><Img src={staticFile('assets/nine.png')} style={{...pos(-100*col+'%',-100*row+'%','300%','300%')}}/></Full></Full>}
function Icon({name,f,x,y,w,d=0}){
let k={phone:1,shield:1,school:1,card:2,lock:2,talk:3,mail:4,parcel:4,warning:5,cloud:6,camera:7,ai:7,game:8,heart:9,rescue:10}[name]||1
return <div style={{...pos(x,y,w,w),...enter(f,d,25,0)}}><svg viewBox="0 0 80 80" width={w} height={w} style={{transform:'rotate('+8*Math.sin(f/18)+'deg)'}} stroke={ink} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" fill="none" dangerouslySetInnerHTML={{__html:art[k-1]}}/></div>}
function Scene({s,f,cover=false}){
const {chapter:n,kind:k,topic,heading,a,b,icon,ai}=s.visual,p=Number(s.pose.slice(1)),t=cl(f/s.durationInFrames)
const open=k==='open',end=k==='finish',screen=['device','alert','chat'].includes(k),alert=k==='alert',pair=k==='pair',steps=k==='steps'||k==='duo'||pair
const delay=cover?0:open?13:end?24:Math.max(21,Math.min(s.captions[1]?.start||46,Math.round(s.durationInFrames*.44))-6),w=1100
const label=(str,x,y,width,height,size,bg=white,d=0,turn=0,color=ink)=><Label {...{f,x,y,w:width,h:height,bg,d,turn,color,size:Math.min(size,(width-62)/str.length)}}>{str}</Label>
const color=alert?'#ffdcd3':end?mint:screen?'#cfebff':steps?'#d1f7e9':'#fff1c1'
return <Full style={{background:color}}>
{ai?<><Photo id={n} t={t} bg={s.visual.background}/><Full style={{background:'linear-gradient(85deg,#192f5088,transparent 78%)'}}/></>:<Full style={{backgroundImage:'radial-gradient(#1f476723 4px, transparent 4px)',backgroundSize:'50px 50px',backgroundPosition:(f*.43)+'px '+(f*.16)+'px'}}/>}
{end&&n!==10&&<Stars f={f}/>}
{ai||end?<>{label(open?topic:heading,110,220,905,116,61,ink,0,-2,white)}
{label(a,97,385,w,174,99,white,3,-2)}
{label(b,145,588,w,192,112,yellow,delay,1)}
<Girl n={p} x={1315} y={241} w={open?552:480} stand={!open} f={f} shock={p===11}/>
<Icon name={icon} x={1005} y={171} w={190} f={f}/></>:
<>{label(heading,130,187,1050,125,69,ink,0,0,white)}
<Girl n={p} x={1322} y={266} w={screen?480:503} stand={!screen} f={f} shock={p===11}/>
{screen?<><div style={{...pos(105,357,1130,470),...box(ink,52),padding:19,...enter(f,1)}}><div style={{...pos(24,24,1070,410),background:alert?'#ffeae0':'#f3faff',borderRadius:34}}/></div>
<Icon name={icon} x={148} y={414} w={138} f={f}/>
{label(a,290,424,866,131,64,alert?'#ffc6b0':white,5)}
{label(b,208,611,941,142,75,k==='chat'?mint:yellow,delay)}
</>:steps?<>{[a,b].map((str,i)=>{let d=i?delay:4,y=380+235*i
return <div key={i}>{label(str,357,y,868,168,72,pair&&i?'#ffd1c5':i?yellow:white,d)}
{pair?label(i?'送らない':n===7?'使う':'伝える',95,y+21,248,126,48,i?'#ffc4b3':mint,d):<Check f={f} x={155} y={y+11} w={145} d={d+2}/>}</div>})}
<Icon name={icon} x={1115} y={126} w={183} f={f}/></>:<>
{label(a,108,390,1090,163,78,white,4,-1)}
{label(b,136,623,1070,171,91,yellow,delay,1)}
<Icon name={icon} x={1102} y={244} w={211} f={f}/>
{k==='math'?<div style={{...pos(170,568,980,36),...center,gap:7}}>{Array.from({length:30},(_,i)=><div key={i} style={{width:24,height:35,background:i<30*cl((f-5)/(delay-4))?teal:white,borderRadius:9}}/>)}</div>:k==='share'?<div style={{...pos(210,565,880,49),...center,gap:53}}>{Array.from({length:7},(_,i)=><div key={i} style={{width:49,height:49,borderRadius:30,background:teal,...enter(f,7+i*4,0)}}/>)}</div>:null}</>}
</>}</Full>}

const Header=({s})=><>
<div style={{...pos(72,46,619,85),background:ink,color:white,borderRadius:48,...center,fontSize:38,fontWeight:900,letterSpacing:1}}>
<svg viewBox="0 0 54 58" width="51" style={{marginRight:17}}><path fill={mint} d="M27 2L51 12V28Q50 44 27 56Q4 44 3 28V12Z"/><path d="M14 26l9 10 16-18" fill="none" stroke={ink} strokeWidth="6"/></svg>{s.visual.series||"ネットの安全教室"}<span style={{color:yellow,marginLeft:19}}>第{s.visual.chapter}章</span></div>
{(s.visual.ai||s.pose==='p11'||variantFor(Number(s.pose.slice(1))))&&<div style={{...pos(1594,51,251,60),...center,borderRadius:17,color:white,background:'#19304dda',fontSize:29,fontWeight:700}}>一部にAI生成画像</div>}
</>
function Frame({s,hideCaptions}){
 const f=useCurrentFrame(),cap=s.captions.find(c=>f>=c.start&&f<c.end)
 return <Full>
 <Scene s={s} f={f} cover={hideCaptions}/>
 <Header s={s}/>
 {cap&&!hideCaptions&&<div style={{...pos(0,896,1920,131),...center}}><span style={{fontSize:53,fontWeight:800,color:white,background:'#142846f7',padding:'18px 56px 23px',lineHeight:1.38,borderRadius:28,letterSpacing:1,whiteSpace:'nowrap',boxShadow:'0 5px 0 #ffffffab'}}>{cap.text}</span></div>}
 {!hideCaptions&&s.idx>0&&f<13&&<Full style={{background:teal,transform:'translateX('+(-102*ease(f/13))+'%) skewX(-5deg)',borderRight:'42px solid '+yellow}}/>}
 </Full>
}
export const ShortVideo=({shots=[],totalFrames,sfx=[],hideCaptions=false,silent=false})=>{
 const f=useCurrentFrame()
 return <Full style={{fontFamily:font,color:ink,overflow:'hidden'}}>
 {shots.map(s=><Sequence key={s.id} from={s.from} durationInFrames={s.durationInFrames}>
 <Frame s={s} hideCaptions={hideCaptions}/>
 {!silent&&<Sequence from={s.audioOffset} layout="none"><Html5Audio src={staticFile(s.audio)}/></Sequence>}
 </Sequence>)}
 {!silent&&sfx.map((s,i)=><Sequence key={i} from={s.from} durationInFrames={48} layout="none"><Html5Audio src={staticFile(s.src)} volume={s.volume*.62}/></Sequence>)}
 {!hideCaptions&&<div style={{...pos(0,1065,1920,15),background:ink}}><div style={{background:yellow,width:(f+1)/totalFrames*100+'%',height:15}}/></div>}
 </Full>
}
export const Thumbnail=({thumb:u})=> <Full style={{fontFamily:font,color:ink,background:mint}}>
 <Photo id={u.chapter} t={.4} bg={u.background}/>
 <div style={{...pos(0,0,1280,720),background:'linear-gradient(100deg,#19304dbd,transparent 82%)'}}/>
 <Label f={60} x={58} y={53} w={690} h={84} size={43} bg={ink} color={white}>{u.series||"ネットの安全教室"}　　第{u.chapter}章</Label>
 <Label f={60} x={41} y={184} w={680} h={152} size={Math.min(107,620/u.line1.length)} turn={-4}>{u.line1}</Label>
 <Label f={60} x={72} y={344} w={650} h={190} size={Math.min(142,592/u.line2.length)} bg={yellow} turn={-4}>{u.line2}</Label>
 <Label f={60} x={85} y={588} w={610} h={90} size={Math.min(50,560/u.topic.length)} bg={mint}>{u.topic}</Label>
 <Girl n={u.face} x={752} y={133} w={474} f={56} angle={4}/>
 </Full>
export const ThumbnailVertical=Thumbnail
