import React from 'react'
import {AbsoluteFill, Img, staticFile} from 'remotion'
import {portraitPath, variants, variantFor} from './poses.js'
import clips from './clips.json'

const fontFamily='"Noto Sans JP Bundled", sans-serif'
const rect=(left,top,width,height)=>({position:'absolute',left,top,width,height})
const ink='#142744'

function Text({x,y,w,h,max,text,fill='white',bg,tilt=0,round=22}){
 const size=Math.min(max,(w-34)/Math.max(1,Array.from(text).length))
 return <div style={{...rect(x,y,w,h),fontSize:size,display:'flex',alignItems:'center',justifyContent:'center',
   whiteSpace:'nowrap',lineHeight:1.1,letterSpacing:'-.035em',transform:'rotate('+tilt+'deg)',color:fill,
   ...(bg?{background:bg,borderRadius:round,border:'5px solid '+ink,boxSizing:'border-box',boxShadow:'0 9px '+ink}
   :{WebkitTextStroke:Math.min(15,size*.13)+'px '+ink,paintOrder:'stroke fill',textShadow:'0 9px '+ink})}}>{text}</div>
}

// Designed at 1280×720 and 1080×1920. Never mirror the character or her hair bow.
export function Cover({thumb,vertical=false}){
 const {face,line1,line2,series,topic,chapter}=thumb
 const {base,dark,accent,side}=variantFor(face)||variants[1]
 const left=side==='left',v=vertical
 const high=v && (face===13||face===16)
 const x=left?550:44
 const size=v?(face===15?1160:face===14?1270:1380):(face===15?852:815)
 const cx=v?(face===14?491:535):(left?271:1003)
 const y=v?(high?74:face===15?626:650):37
 const badge=(series||'ネットの安全教室')+(chapter?'　 第'+chapter+'章':'')
 const texture={
  12:'repeating-linear-gradient(125deg, transparent 0 70px,#ffffff14 70px 100px)',
  13:'radial-gradient(#ffffff45 3px,transparent 4px) 0 0 / 28px 28px',
  14:'repeating-conic-gradient(from 2deg at 68% 55%, transparent 0 10deg,#ffffff1c 10deg 16deg)',
  15:'repeating-linear-gradient(45deg, transparent 0 60px,#9fffee22 60px 63px)',
  16:'radial-gradient(circle at 75% 30%, #a8dfff47, transparent 60%)'
 }[face]
 return <AbsoluteFill style={{fontFamily,fontWeight:900,overflow:'hidden',background:'linear-gradient(148deg,'+dark+','+base+')'}}>
  <AbsoluteFill style={{background:texture}}/>
  <div style={{...rect(cx-size*.39,y+size*.045,size*.78,size*.78),background:accent,borderRadius:face===15?'23%':'50%',
   border:'7px solid '+ink,transform:face===15?'rotate(15deg)':undefined}}/>
  <div style={{...rect(0,0,v?1080:1280,v?(high?1012:1604):720),overflow:'hidden'}}>
   <Img src={staticFile(portraitPath(face))} style={{...rect(cx-size/2,y,size,size),objectFit:'contain',clipPath:clips[face-1]}}/>
  </div>
  {v&&<div style={{...rect(0,high?1012:1604,1080,high?908:316),background:dark,borderTop:'8px solid '+ink}}/>}
  {v?<>
   <Text x={96} y={high?969:115} w={868} h={105} max={52} text={badge} bg={accent} fill={ink} round={60}/>
   <Text x={40} y={high?1100:246} w={974} h={176} max={138} text={line1} tilt={left?2:-2}/>
   <Text x={38} y={high?1284:425} w={974} h={208} max={170} text={line2} fill={accent} tilt={left?2:-2}/>
   <Text x={82} y={1540} w={885} h={129} max={74} text={topic} bg="white" fill={ink}/>
  </>:<>
   <Text x={x+42} y={54} w={612} h={82} max={38} text={badge} bg={accent} fill={ink} round={48}/>
   <Text x={x} y={167} w={690} h={148} max={109} text={line1} tilt={left?2:-3}/>
   <Text x={x} y={324} w={690} h={194} max={151} text={line2} fill={accent} tilt={left?2:-3}/>
   <Text x={x+43} y={561} w={598} h={99} max={55} text={topic} bg="white" fill={ink}/>
  </>}
 </AbsoluteFill>
}

// All variants use the same headline for comparison on a phone-sized grid.
export function ContactSheet({thumb}){
 return <AbsoluteFill style={{fontFamily,background:'#edf6f7',fontWeight:900,color:ink}}>
  {variants.map(({face,label},i)=><div key={face} style={rect(18+320*i,0,300,834)}>
   <div style={{...rect(0,0,300,80),display:'flex',alignItems:'center',justifyContent:'center',fontSize:26}}>{face}　{label}</div>
   {[true,false].map(vertical=><div key={String(vertical)} style={{...rect(0,vertical?80:632,vertical?1080:1280,vertical?1920:720),transformOrigin:'top left',transform:'scale('+(300/(vertical?1080:1280))+')'}}>
    <Cover thumb={{...thumb,face}} vertical={vertical}/>
   </div>)}
  </div>)}
 </AbsoluteFill>
}
