const fs=require('node:fs'),crypto=require('node:crypto')
const folder='uploads'
function upload(req,res){
 const file=req.body
 try{
 if(!Buffer.isBuffer(file)||file.toString('ascii',0,4)!=='glTF'||file.readUInt32LE(4)!==2||file.readUInt32LE(8)!==file.length||file.toString('ascii',16,20)!=='JSON')throw Error()
 const doc=JSON.parse(file.toString('utf8',20,20+file.readUInt32LE(12)))
 if(!doc.meshes?.length||!doc.buffers?.length||doc.buffers.length>2||doc.buffers.some((b,i)=>b.byteLength>32000000||(i&&!b.extensions?.EXT_meshopt_compression?.fallback))||/"uri"\s*:/.test(JSON.stringify(doc))||doc.images?.some(i=>!['image/png','image/jpeg','image/webp'].includes(i.mimeType))||doc.nodes.length>500||doc.accessors.some(a=>a.count>1500000))throw Error()
 const name=crypto.randomUUID()+'.glb'
 fs.mkdirSync(folder,{recursive:true})
 fs.writeFileSync(folder+'/'+name,file)
 res.json({model:'/models/'+name})
 }catch{res.status(400).json({error:'Use a self-contained GLB 2.0 with embedded textures.'})}
}
module.exports=upload

