function envDB(){return process.env.TEST_MODE==='1'?':memory:':'shop.db'}
const app=require('express')(),crypto=require('crypto'),db=new(require('node:sqlite').DatabaseSync)(envDB())
db.exec('CREATE TABLE IF NOT EXISTS users(email TEXT PRIMARY KEY,salt TEXT,hash TEXT);CREATE TABLE IF NOT EXISTS orders(id INTEGER PRIMARY KEY,email TEXT,data TEXT,status TEXT);CREATE TABLE IF NOT EXISTS products(id INTEGER PRIMARY KEY,data TEXT)')
const q=s=>db.prepare(s),products=()=>q('SELECT data FROM products ORDER BY id').all().map(p=>JSON.parse(p.data))
if(!products().length)['Ivory Sherwani','Emerald Anarkali','Indigo Kurta','Ruby Zari Saree','Olive Camp Shirt','Floral Dress Material','Embroidered Juttis','Pearl Jhumkas'].forEach((name,id)=>q('INSERT INTO products VALUES(?,?)').run(id,JSON.stringify({id,name,category:id,image:id+'.webp',price:[6490,3890,990,4990,1290,850,1590,790][id],stock:10,color:['Ivory','Emerald','Indigo','Ruby','Olive','Multicolour','Gold','Gold'][id],material:['Silk blend','Georgette','Cotton','Silk','Linen','Cotton','Leather','Brass'][id],sizes:({2:'4Y,6Y,8Y',3:'Free size',5:'3 m',6:'36,37,38,39,40',7:'Pair'})[id]||'S,M,L,XL',offer:''})))
const sessions=new Map(),attempts=new Map(),env=process.env
app.use((req,res,next)=>{res.set('Content-Security-Policy',"default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; connect-src 'self' blob: data:; worker-src 'self' blob:; style-src 'self' 'unsafe-inline'; img-src 'self' https: blob: data:; frame-ancestors 'none'; base-uri 'none'");next()},require('express').static('public'),require('express').json())
app.use('/models',require('express').static('uploads'))
app.post('/upload',(req,res,next)=>{
 const u=sessions.get(req.headers.cookie?.match(/(?:^|; )sid=([a-f0-9]+)/)?.[1])
 if(req.get('x-shop')!=='1'||!u?.admin||u.until<Date.now())return res.sendStatus(403)
 next()
},require('express').raw({type:'model/gltf-binary',limit:'12mb'}),require('./models.cjs'))
if(!products().some(p=>p.studio)){
 for(const color of ['Peacock','Garnet']){
 const id=products().length
 q('INSERT INTO products VALUES(?,?)').run(id,JSON.stringify({id,name:'Nila Flared Gown',category:1,image:color+'0.webp',gallery:[1,2].map(j=>color+j+'.webp').join(','),model:'/nila.glb',studio:true,color,material:'Silk blend',sizes:'S,M,L,XL',price:3490,stock:8,offer:''}))
 }}
app.post('/api/:action',(req,res)=>{
res.set('Cache-Control','no-store')
const fail=(error='Check your details and try again')=>res.status(400).json({error})
if(req.get('x-shop')!=='1'||!req.is('json'))return fail()
const a=req.params.action,b=req.body,token=req.headers.cookie?.match(/(?:^|; )sid=([a-f0-9]+)/)?.[1],s=sessions.get(token),user=s?.until>Date.now()?s:null
const login=(email,admin=false)=>{const id=crypto.randomBytes(32).toString('hex');sessions.delete(token);sessions.set(id,{email,admin,until:Date.now()+28800000});res.cookie('sid',id,{httpOnly:true,sameSite:'strict',secure:env.NODE_ENV==='production'});res.json({})}
if(a==='state')return res.json({products:products(),user,orders:user?q('SELECT * FROM orders WHERE email=? OR ? ORDER BY id DESC').all(user.email,+user.admin).map(o=>({...o,...JSON.parse(o.data)})):[],phone:env.WHATSAPP||'918115017959',address:env.ADDRESS||'Shikarganj, Chakia, Chandauli, Uttar Pradesh 232103, India',social:env.INSTAGRAM})
if(a==='logout'){sessions.delete(token);return res.json({})}
if(['register','login'].includes(a)){
const key=req.ip+Math.floor(Date.now()/60000);attempts.set(key,(attempts.get(key)||0)+1);if(attempts.get(key)>15)return fail('Try again in a minute')
const email=String(b.email).trim().toLowerCase(),pw=b.password
if(typeof pw!=='string'||pw.length<10||pw.length>128)return fail('Use 10–128 characters')
if(email==='admin'&&a==='login'&&env.ADMIN_PASSWORD===pw)return login(email,true)
if(!/^\S+@\S+\.\S+$/.test(email))return fail()
const u=q('SELECT * FROM users WHERE email=?').get(email),salt=u?.salt||crypto.randomUUID(),hash=crypto.scryptSync(pw,salt,64).toString('hex')
if(a==='register'&&!u)q('INSERT INTO users VALUES(?,?,?)').run(email,salt,hash)
else if(a!=='login'||u?.hash!==hash)return fail()
return login(email)}
if(!user)return fail('Please sign in again')
if(a==='order'&&!user.admin&&Array.isArray(b.items)&&b.items.length&&typeof b.address==='string'&&b.address.trim().length>=5){
db.exec('BEGIN IMMEDIATE')
try{const items=b.items.map(({id,size,qty,price})=>{let p=products().find(p=>p.id===id);if(!p||!Number.isSafeInteger(qty)||qty<1||qty>p.stock||!p.sizes.split(',').includes(size)||price!==p.price)throw Error()
p.stock-=qty;q('UPDATE products SET data=? WHERE id=?').run(JSON.stringify(p),id);return {name:p.name,color:p.color,size,qty,price}})
q('INSERT INTO orders(email,data,status) VALUES(?,?,?)').run(user.email,JSON.stringify({items,address:b.address,date:new Date().toISOString()}),'Received');db.exec('COMMIT');return res.json({})}catch{db.exec('ROLLBACK');return fail('Stock or price changed. Refresh and check your bag.')}}
if(user.admin&&a==='save'){
if(b.model&&b.model!=='/nila.glb'&&!/^\/models\/[a-f0-9-]{36}\.glb$/.test(b.model))return fail()
if(b.studio!==products().find(x=>x.id===b.id)?.studio)return fail()

if(![b.name,b.material,b.color,b.sizes,b.image].every(v=>typeof v==='string'&&v.trim())||![b.price,b.stock,b.category,b.id].every(v=>Number.isSafeInteger(v)&&v>=0)||b.category>7||!b.price)return fail()
q('INSERT OR REPLACE INTO products VALUES(?,?)').run(b.id,JSON.stringify(b));return res.json({})}
if(user.admin&&a==='track'&&['Packed','Dispatched','Delivered'].includes(b.status)){q('UPDATE orders SET status=? WHERE id=?').run(b.status,b.id);return res.json({})}
return fail()})
module.exports=app.listen(Number(env.PORT)||4173,'127.0.0.1')


