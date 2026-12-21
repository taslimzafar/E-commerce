process.env.TEST_MODE='1'
process.env.PORT='4182'
process.env.ADMIN_PASSWORD=require('crypto').randomUUID()
const server=require('./server.cjs'),assert=require('node:assert/strict')
async function run(){
let cookie=''
const upload=body=>fetch('http://127.0.0.1:4182/upload',{method:'POST',headers:{cookie,'content-type':'model/gltf-binary','x-shop':'1'},body})
const glb=require('fs').readFileSync('public/nila.glb')
assert.equal((await upload(glb)).status,403)
async function api(path,data={}){
let r=await fetch('http://127.0.0.1:4182/api/'+path,{method:'POST',headers:{cookie,'content-type':'application/json','x-shop':'1'},body:JSON.stringify(data)})
cookie=r.headers.get('set-cookie')?.split(';')[0]||cookie;return r.json()}
await api('register',{email:'test@example.test',password:'sample-login'})
let p=(await api('state')).products[0]
assert((await api('save',p)).error)
const order={items:[{...p,size:'S',qty:1}],address:'example'}
assert.deepEqual(await api('order',order),{})
assert.equal((await api('state')).products[0].stock,9)
await api('login',{email:'admin',password:process.env.ADMIN_PASSWORD})
assert.equal((await upload('invalid')).status,400)
const {model}=await (await upload(glb)).json()
assert.match(model,/^\/models\//)
assert.deepEqual(await api('save',{...p,stock:0,offer:'Sample',model}),{})
assert.equal((await api('state')).products[0].model,model)
assert.equal((await fetch('http://127.0.0.1:4182'+model)).status,200)
require('fs').unlinkSync('uploads/'+require('path').basename(model))
assert.deepEqual(await api('track',{id:1,status:'Packed'}),{})
assert.equal((await api('state')).orders[0].status,'Packed')
await api('login',{email:'test@example.test',password:'sample-login'})
assert((await api('order',order)).error)
console.log('permissions, stock, order tracking passed')}
run().finally(()=>server.close())
