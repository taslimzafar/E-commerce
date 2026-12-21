import {NodeIO} from '@gltf-transform/core'
import {EXTMeshoptCompression,KHRMeshQuantization} from '@gltf-transform/extensions'
import {MeshoptEncoder} from 'meshoptimizer'
import {meshopt} from '@gltf-transform/functions'
await MeshoptEncoder.ready
const io=new NodeIO().registerExtensions([EXTMeshoptCompression,KHRMeshQuantization]).registerDependencies({'meshopt.encoder':MeshoptEncoder})
const doc=await io.read('atelier.glb')
await doc.transform(meshopt({encoder:MeshoptEncoder,level:'medium'}))
await io.write('public/nila.glb',doc)
