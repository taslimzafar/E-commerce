import React,{useState,Suspense} from 'react'
const Viewer=React.lazy(()=>import('./viewer.jsx'))
class Boundary extends React.Component{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?<p>3D unavailable. Select Photos to browse.</p>:this.props.children}
}
export function Gallery({product:p}){
 const [mode,set]=useState(p.model?'3D':'Photos'),[index,choose]=useState(0),[zoom,Z]=useState(false),[form,F]=useState(true)
 const images=[p.image,...(p.gallery||'').split(',').map(x=>x.trim()).filter(Boolean)]
 return <section className="gallery">
 <div className="modes">{p.model&&['3D','Photos'].map(x=><button key={x} aria-pressed={x===mode} onClick={()=>set(x)}>{x}</button>)}{mode==='3D'&&<button className="ml-auto" onClick={()=>F(!form)}>{form?'Garment only':'Show mannequin'}</button>}</div>
 {mode==='3D'?<Boundary><Suspense fallback={<div className="stage">Loading showroom…</div>}><Viewer product={p} form={form}/></Suspense></Boundary>:<><button className="overflow-hidden w-full" onClick={()=>Z(!zoom)} aria-label="Zoom"><img style={{transform:zoom?'scale(1.85)':''}} className="w-full max-h-[50vh] object-contain" src={images[index]} alt={p.name}/></button>{images.length>1&&<div className="modes">{images.map((x,j)=><button key={j} aria-pressed={index===j} onClick={()=>{choose(j);Z(false)}}><img style={{width:42}} src={x} alt={'View '+(j+1)}/></button>)}</div>}</>}
 {mode==='3D'&&<center>Drag to rotate · Pinch or scroll to zoom</center>}
 </section>
}
export function Upload({p,F,E}){
 return <><label>Verified model · GLB up to 12 MB<input type="file" accept=".glb" onChange={async e=>{
 const file=e.target.files[0];if(!file)return
 if(file.size>12582912)return E('File exceeds 12 MB')
 E('Uploading…')
 try{const r=await fetch('/upload',{method:'POST',body:file,headers:{'Content-Type':'model/gltf-binary','x-shop':'1'}})
 if(!r.ok)throw Error()
 const {model}=await r.json();F(old=>old.id===p.id?{...old,model}:old);E('Uploaded. Save to associate this model.')}
 catch{E('Upload failed. Check GLB format and admin session.')}
 }}/></label>{p.model&&<button type="button" onClick={()=>F({...p,model:''})}>Remove model</button>}
 <label>Additional image URLs, comma separated<input value={p.gallery||''} onChange={e=>F({...p,gallery:e.target.value})}/></label></>
}
