import React from 'react'
import {Composition,registerRoot,delayRender,continueRender,cancelRender,AbsoluteFill,Freeze} from 'remotion'
import * as First from './First.jsx'
import * as Lesson from './Lesson.jsx'
import {Cover,ContactSheet} from './Covers.jsx'
import {variantFor} from './poses.js'
import font from './fonts/NotoSansJP-VF.ttf'
import sample from '../examples/02.json'
if(typeof document!=='undefined'){
 const handle=delayRender('日本語フォント')
 new FontFace('Noto Sans JP Bundled','url('+font+')',{weight:'100 900'}).load().then(face=>{document.fonts.add(face);continueRender(handle)}).catch(cancelRender)
}
function Movie(props){return props.layout==='first'?<First.ShortVideo {...props}/>:<Lesson.ShortVideo {...props}/>}
function Thumb(props){
 if(variantFor(props.thumb.face))return <Cover {...props}/>
 return props.layout==='first'?<First.Thumbnail/>:<Lesson.Thumbnail {...props}/>
}
function Overview(props){
 return <AbsoluteFill style={{background:'#e0f6ed'}}>{props.shots.map((s,i)=><div key={s.id} style={{position:'absolute',left:(i%3)*480,top:Math.floor(i/3)*270,width:1920,height:1080,transform:'scale(.25)',transformOrigin:'top left'}}><Freeze frame={s.from+Math.floor(s.durationInFrames*.77)}><Movie {...props} silent/></Freeze></div>)}</AbsoluteFill>
}
function Root(){return <>
 <Composition id="Lesson" component={Movie} defaultProps={sample} width={1920} height={1080} fps={30} durationInFrames={sample.totalFrames} calculateMetadata={({props})=>({durationInFrames:props.totalFrames})}/>
 <Composition id="Thumbnail" component={Thumb} defaultProps={sample} width={1280} height={720} fps={30} durationInFrames={1}/>
 <Composition id="ShortCover" component={Cover} defaultProps={{...sample,vertical:true}} width={1080} height={1920} fps={30} durationInFrames={1}/>
 <Composition id="PoseSheet" component={ContactSheet} defaultProps={sample} width={1616} height={820} fps={30} durationInFrames={1}/>
 <Composition id="Overview" component={Overview} defaultProps={sample} width={1440} height={810} fps={30} durationInFrames={sample.totalFrames} calculateMetadata={({props})=>({durationInFrames:props.totalFrames,height:270*Math.ceil(props.shots.length/3)})}/>
</>}
registerRoot(Root)
