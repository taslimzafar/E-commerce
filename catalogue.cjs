const fs=require('fs'),build=require('esbuild'),dest='dist'
process.env.TEST_MODE='1'
process.env.PORT='4193'
const server=require(process.cwd()+'/server.cjs')
;(async()=>{
fs.mkdirSync(dest,{recursive:true})
for(const f of fs.readdirSync('public'))if(/\.(webp|glb|html|css|svg)$/.test(f))fs.copyFileSync('public/'+f,dest+'/'+f)
const {products,address,phone}=await (await fetch('http://127.0.0.1:4193/api/state',{method:'POST',headers:{'x-shop':'1','Content-Type':'application/json'},body:'{}'})).json()
if(!products||!address||!phone)throw Error('Missing catalogue')
const src=fs.readFileSync('shop.jsx','utf8').replace(/async function api.*$/m,'async function api(){return '+JSON.stringify({products,address,phone,orders:[]})+'}').replace('[Search,UserRound,Heart,ShoppingBag].map','[Search,UserRound,Heart,ShoppingBag].map').replace('return <button key={name}',"if(name==='Account')return null;return <button key={name}").replace(/<button onClick=\{\(\)=>open\('Account'\)\}>Account & orders<\/button>/,'').replace(/<button className="cta" onClick=\{\(\)=>\{H\(true\).*?>Checkout<\/button>/,'').replace('This preview accepts practice orders only. No payment or delivery takes place.','Contact the shop on WhatsApp to confirm stock and prices. This sample catalogue takes no payments.').replace('Sample checkout only · No charge','Sample prices · Check availability on WhatsApp')
await build.build({stdin:{contents:src,resolveDir:process.cwd(),loader:'jsx'},bundle:true,format:'esm',splitting:true,minify:true,outdir:dest,entryNames:'shop'})
})().finally(()=>server.close())


