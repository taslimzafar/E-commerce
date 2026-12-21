"""Run with Blender 4.3 bpy from the project directory."""
import bpy as b
from math import sin,cos,pi
b.ops.wm.read_factory_settings(use_empty=True)
def lathe(name,profile,color,cloth=False):
    vertices,faces=[],[]
    n=160 if cloth else 48
    for j,(z,rx,ry) in enumerate(profile):
        for i in range(n):
            a=2*pi*(i/n-.5)
            drape=max(0,1-z/.95)
            r=drape**.85*(.038*sin(16*a+z*1.7)+.014*sin(32*a-z)+.009*cos(9*a)) if cloth else 0
            h=z+(.011*cos(16*a)*drape if cloth else 0)
            vertices.append(((rx+r)*sin(a),-(ry+r)*cos(a),h))
            if j:
                m=j*n+i
                k=j*n+(i+1)%n
                mid=(z+profile[j-1][0])/2
                if cloth and 1.10<mid<1.30 and abs(cos(a+pi/n))<.45*(1-((mid-1.20)/.11)**2)**.5:
                    continue
                faces.append((m-n,k-n,k,m))
    mesh=b.data.meshes.new(name)
    mesh.from_pydata(vertices,[],faces)
    ob=b.data.objects.new(name,mesh)
    b.context.collection.objects.link(ob)
    uv=mesh.uv_layers.new()
    mat=b.data.materials.new(name)
    mat.diffuse_color=(*color,1)
    mat.metallic=.67 if name.startswith('Finial') else .04
    mat.roughness=.34
    ob.data.materials.append(mat)
    for face in mesh.polygons:
        face.use_smooth=True
        for l in face.loop_indices:
            v=mesh.loops[l].vertex_index
            u=(v%n)/n
            if face.index%n==n-1 and u==0:u=1
            uv.data[l].uv=(u,profile[v//n][0]/1.36)
    if cloth:
        mod=ob.modifiers.new('Soft seams','SUBSURF')
        mod.levels=1
        mod.render_levels=1
skirt=[(j/40,.145+.39*(1-j/38)**1.21,.111+.33*(1-j/38)**1.22) for j in range(39)]
lathe('Nila',skirt+[(.98,.143,.109),(1.04,.158,.118),(1.10,.173,.14),(1.145,.18,.147),(1.19,.183,.122),(1.25,.194,.095),(1.278,.207,.075),(1.30,.186,.068),(1.33,.088,.068),(1.335,.071,.068),(1.36,.071,.068)],(.01,.14,.12),True)
lathe('Mannequin',[(1.08,.13,.07),(1.17,.17,.088),(1.26,.189,.067),(1.28,.18,.055),(1.323,.061,.056),(1.425,.06,.056),(1.43,.001,.001)],(.59,.41,.25))
for j,(z,r,h) in enumerate([(1.42,.066,.016),(1.435,.027,.032),(1.466,.044,.013),(-.12,.014,.3),(-.13,.195,.02)]):
    lathe('Finial'+str(j),[(z,.001,.001),(z,r,r),(z+h,r,r),(z+h,.001,.001)],(.84,.46,.15))
b.ops.export_scene.gltf(filepath=b.path.abspath('//atelier.glb'),export_apply=True,export_format='GLB')

