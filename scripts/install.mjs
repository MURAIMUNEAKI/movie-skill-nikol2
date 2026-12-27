import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('..',import.meta.url))
const dir=path.resolve(process.env.CODEX_HOME||path.join(os.homedir(),'.codex'),'skills','nikol2-video')
if(fs.existsSync(dir))throw Error('既存のスキルを保護するため停止しました '+dir)
fs.mkdirSync(dir,{recursive:true})
for(const f of ['SKILL.md','README.md','agents','scripts','src','examples','package.json','package-lock.json','public/assets','public/audio']){
 fs.cpSync(path.join(root,f),path.join(dir,f),{recursive:true,filter:s=>path.basename(s)!=='custom'})
}
console.log('配置先 '+dir+'\n初回はこのフォルダで npm ci を実行してください。')
