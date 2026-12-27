import React from 'react'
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
function Photo({id,t,full=false}){let row=id>1,col=id%2
return <Full style={{overflow:'hidden',background:mint}}><Full style={{transform:'scale('+(1.024+.10*t)+')',transformOrigin:id===2?'50% 90%':id===1?'69% 53%':'38% 40%'}}><Img src={staticFile('assets/places.png')} style={{position:'absolute',width:'200%',height:'200%',left:col?'-100%':0,top:row?'-100%':0}}/></Full></Full>}
const portraitURL=n=>staticFile('assets/'+String(n).padStart(2,'0')+'.png')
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
<Img src={portraitURL(n)} style={{...pos('-27%','-1%','154%','154%'),objectFit:'contain',transform:'translateY('+Math.cos(a/12)*5+'px)'}}/>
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
function Scene({s,f,cover=false}){
 const t=cl(f/s.durationInFrames),id=s.id,p=Number(s.pose.slice(1)),v=s.visual
 const b=s.captions[1]?.start??60,c=s.captions[2]?.start??135
 const pop=(x,y,w,h,text,delay=0,bg=white,sz=66,turn=0)=><Label {...{x,y,w,h,f,d:delay,bg,size:sz,turn}}>{text}</Label>
 const girl=(n=p,x=1280,y=280,w=520,angle=4,start=2)=><Girl key={n} {...{n,f,x,y,w,angle,start,shock:id==='bag',stand:['stop','lock','report','pack','family','wifi','finish'].includes(id)}}/>
 const head=(text,wide=1130)=>pop(104,177,wide,142,text,0,yellow,77,-1.5)
 const flat=[mint,blue,'#ffeab3','#c8eeff','#ffedb0',mint,'#ffd3bf',blue,'#ffe9ac',mint,blue,mint][s.idx]
 return <Full style={{overflow:'hidden',backgroundColor:flat,backgroundImage:'radial-gradient(#17325320 3px,transparent 3px)',backgroundSize:'32px 32px',backgroundPosition:f*.22+'px 0'}}>
 {v.place!=null?<Photo id={v.place} t={t}/>:<Stars f={f}/>}
 {id==='stop'&&<>
 {pop(102,174,688,114,'第１章　端末の持ち帰り',0,yellow,50,-2)}
 {pop(98,648,1060,174,'バスを降りたら…',18,white,105,1)}
 {girl(1,1290,304,500,4,3)}
 </>}
 {id==='bag'&&<>
 <svg style={pos(0,0,1920,1080)}>{Array.from({length:42},(_,i)=><path key={i} d={'M960 540l'+(Math.cos(i*2.4)*1450)+' '+(Math.sin(i*2.4)*1450)} stroke="white" strokeWidth={i%2?6:13} strokeDasharray={'0 '+(500+180*Math.sin(f/5+i))+' 820'} opacity=".56"/>)}</svg>
 {pop(72,205,965,215,'タブレットが',0,white,137,-4)}
 {pop(168,425,744,311,'ない！',cover?0:19,yellow,221,-5)}
 {girl(4,1190,190,618,6,0)}
 </>}
 {id==='call'&&<>
 {head('気づいたら、すぐ連絡！')}
 {[[0,'安全な場所で止まる'],[b-9,'家の人に伝える'],[c-8,'学校の連絡先に知らせる']].map(([d,label],i)=><div key={i} style={{...pos(144,385+i*154,1045,126),...center,...box(i===2?yellow:white),...enter(f,d),fontSize:60,fontWeight:900,paddingLeft:96}}>
 <Check x={29} y={14} f={f} d={d+3}/>{label}</div>)}
 {girl(7,1300,270,505)} </>}
 {id==='lock'&&<>
 {head('明日の朝まで待たない')}
 <div style={{...pos(135,415,310,260),...enter(f,14)}}>
 <svg viewBox="0 0 300 250" stroke={ink} strokeWidth="8" strokeLinejoin="round"><path fill={white} d="M12 228V95H290V228Z"/><path fill={coral} d="M0 97L150 12 300 97Z"/><path d="M103 225V87H197V225Z" fill="#ffeeba"/><circle cx="150" cy="99" r="34" fill={white}/><path d="M150 75V100H169"/><path d="M126 224V168H174V224Z" fill={mint}/>{[30,63,213,246].map(x=><rect key={x} x={x} y="132" width="23" height="48" fill={blue}/>)}</svg></div>
 {[0,1,2,3].map(i=><div key={i} style={{...pos(477+i*44,538,25,25),background:teal,borderRadius:20,opacity:.24+.76*Math.pow((1+Math.cos(f/5-i*1.5))/2,3)}}/>)}
 <Tablet f={f} x={676} y={361} w={510} d={15}><Padlock x={110} y={25} w={240} f={f} d={b+23}/></Tablet>
 {pop(145,735,1030,112,'学校から遠隔ロックできることも',b,white,53)}
 {girl(2)} </>}
 {id==='route'&&<>
 {head('２つの場所を分けて伝える',1280)}
 {[2,0].map((n,i)=><div key={i} style={{...pos(95+i*638,370,580,432),...box(white),...enter(f,i?b-8:10),padding:11}}>
 <div style={{height:272,position:'relative',overflow:'hidden',borderRadius:20}}><Photo id={n} t={t}/></div>
 <div style={{fontSize:39,textAlign:'center',color:teal,fontWeight:800,marginTop:9}}>{i?'ないと気づいた場所':'最後に使った場所'}</div>
 <div style={{fontSize:53,lineHeight:1.14,textAlign:'center',fontWeight:900}}>{i?'バス停':'教室'}</div></div>)}
 {girl(4,1392,355,430)}
 </>}
 {id==='report'&&<>
 {head('先生への連絡例',815)}
 {['最後に使ったのは教室です。','午後４時、バス停で気づきました。','ロックしたかは覚えていません。'].map((msg,i)=><div key={i} style={{...pos(110+32*i,381+160*i,1150,126),...box(white,48),borderBottomRightRadius:6,...center,...enter(f,[4,b-6,c-6][i]),fontSize:55,fontWeight:800}}>{msg}</div>)}
 {girl(7,1340,325,474)}
 </>}
 {id==='rewind'&&<>
 {pop(105,230,862,160,'時間を戻して…',0,yellow,91,-3)}
 {pop(130,472,795,196,'下校の前へ',b-17,white,118,2)}
 <div style={{...pos(1105,179,622,622),...box(white,'50%'),...enter(f,2)}}>
 <svg viewBox="0 0 600 600" stroke={ink} strokeLinecap="round">{Array.from({length:12},(_,i)=><path key={i} d="M300 28v32" strokeWidth={i%3?9:18} transform={'rotate('+i*30+' 300 300)'}/>)}
 <path d="M300 300V148" strokeWidth="34" transform={'rotate('+(120-30*ease((f-21)/128))+' 300 300)'}/>
 <path d="M300 300V82" stroke={coral} strokeWidth="21" transform={'rotate('+(-360*ease((f-21)/128))+' 300 300)'}/><circle cx="300" cy="300" r="23" fill={yellow} strokeWidth={8}/></svg></div>
 {girl(2,1478,504,355)}
 </>}
 {id==='pack'&&<>
 {head('教室を出る前に',930)}
 {['持ち帰りのルール','かばんに端末を入れたか'].map((label,i)=><div key={i} style={{...pos(114,412+i*186,1102,151),...box(white),...center,...enter(f,i?c-17:12),paddingLeft:95,fontSize:64,fontWeight:900}}>
 <Check x={32} y={24} f={f} d={i?c:34} w={94}/>{label}</div>)}
 {girl(9,1280,270,530)}</>}
 {id==='family'&&<>
 {pop(110,184,825,130,'「ちょっと貸して」',0,white,68,-3)}
 <Tablet f={f} x={172} y={386} w={592} d={8} screen="#def6f3">
 {[0,1].map(i=><div key={i} style={{...pos(35+i*243,58,226,222),background:white,borderRadius:22,paddingTop:21,...enter(f,15+i*5),textAlign:'center',fontSize:38,fontWeight:900}}>
 <svg viewBox="0 0 170 115" width="155" style={{display:'block',margin:'0 auto 9px'}}><rect x="6" y="5" width="158" height="100" rx="12" fill={i?yellow:blue} stroke={ink} strokeWidth="6"/>{i?<path d="M30 36H140M30 57H140M30 78H106" stroke={ink} strokeWidth="7"/>:<><circle cx="120" cy="34" r="15" fill={yellow}/><path d="M12 97l48-63 42 48 19-18 35 33Z" fill={teal}/></>}</svg>{i?'班の資料':'友達の写真'}</div>)}</Tablet>
 {pop(782,421,527,252,'ログイン中は\n貸さない',b-6,yellow,72,-5)}
 {girl(f<b?4:11,1320,287,478,4,f<b?1:b)}
 </>}
 {id==='library'&&<>
 {head('図書館で席を立つとき',1110)}
 <div style={{transform:'translateX('+ease((f-c-35)/45)*275+'px) translateY('+(-65*ease((f-c-35)/45))+'px)'}}>
 <Tablet f={f} x={222} y={406} w={590} d={5} screen={f<c?'#2e425e':blue}>
 {f<c?<div style={{fontSize:57,fontWeight:900,color:white}}>画面を暗く</div>:<Padlock x={125} y={28} w={270} f={f} d={c+17}/>}
 </Tablet></div>
 {f<c?pop(784,486,558,156,'まだ操作できる',b-8,white,60,-4):pop(120,681,1040,159,'ロックして、持ち歩く',c,yellow,78,-2)}
 {girl(f<c?4:9,1315,268,488,5,f<c?0:c)}</>}
 {id==='wifi'&&<>
 {head('自分のスマホと学校のWi-Fi',1330)}
 <div style={{...pos(180,371,278,463),...box(ink,46),...enter(f,7,22,-7),padding:14}}>
 <div style={{borderRadius:28,...center,background:white,height:'100%'}}>
 <svg width="224" viewBox="0 0 240 210" fill="none" strokeWidth="20" strokeLinecap="round" stroke={teal}>
 {[0,1,2].map(i=><path key={i} opacity={.18+.82*cl((f-10-i*6)/10)} d={'M'+(88-i*33)+' '+(133-i*37)+' Q120 '+(106-66*i)+' '+(152+i*33)+' '+(133-i*37)}/>)}<circle cx="120" cy="175" fill={teal} r="9"/></svg>
 </div></div>
 {pop(501,422,733,128,'パスワードを知っていても',12,white,48)}
 {pop(524,587,711,184,'先に学校の許可',b-10,yellow,79,-2)}
 {girl(2,1310,304,490)}
 </>}
 {id==='finish'&&<>
 <div style={{...pos(82,170,1080,640),...center,...enter(f,1,66,-3),fontSize:143,lineHeight:1.24,fontWeight:900,flexDirection:'column'}}>
 <div style={{fontSize:55,marginBottom:24,color:teal}}>自分と友達の情報を守る</div>
 <div>なくしたら、</div>
 <div style={{background:'linear-gradient(transparent 64%,#ffe26a 64%)',...enter(f,16,38)}}>すぐ連絡。</div>
 <div style={{...box(white,32),marginTop:38,fontSize:53,padding:'17px 56px',...enter(f,b-6)}}>家の人と学校に知らせよう</div></div>
 {girl(f<c?3:5,1230,205,548,4,f<c?1:c)}
 </>}
 </Full>
}
const Header=({s})=><>
<div style={{...pos(72,46,619,85),background:ink,color:white,borderRadius:48,...center,fontSize:38,fontWeight:900,letterSpacing:1}}>
<svg viewBox="0 0 54 58" width="51" style={{marginRight:17}}><path fill={mint} d="M27 2L51 12V28Q50 44 27 56Q4 44 3 28V12Z"/><path d="M14 26l9 10 16-18" fill="none" stroke={ink} strokeWidth="6"/></svg>ネットの安全教室<span style={{color:yellow,marginLeft:19}}>第１章</span></div>
{(s.visual.ai||s.id==='route'||s.id==='family')&&<div style={{...pos(1594,51,251,60),...center,borderRadius:17,color:white,background:'#19304dda',fontSize:29,fontWeight:700}}>一部にAI生成画像</div>}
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
export const Thumbnail=()=> <Full style={{fontFamily:font,color:ink,background:mint}}>
 <Photo id={0} t={.4}/>
 <div style={{...pos(0,0,1280,720),background:'linear-gradient(100deg,#19304dbd,transparent 82%)'}}/>
 <Label f={60} x={58} y={53} w={690} h={84} size={43} bg={ink} color={white}>ネットの安全教室　　第１章</Label>
 <Label f={60} x={41} y={184} w={680} h={152} size={99} turn={-4}>タブレットが</Label>
 <Label f={60} x={109} y={335} w={510} h={205} size={159} bg={yellow} turn={-4}>ない！</Label>
 <Label f={60} x={85} y={588} w={610} h={90} size={49} bg={mint}>端末の持ち帰り</Label>
 <Girl n={4} x={752} y={133} w={474} f={56} angle={4}/>
 </Full>
export const ThumbnailVertical=Thumbnail
