from etui import *
from logo import export_logo

def print_pose(parts):
    b,d,l=parts.values()
    return [b,d.rotate((0,0,0),(1,0,0),180).translate((0,0,TOP)),
            l.rotate((0,0,0),(0,1,0),-90).translate((10.84,31.25,WIDTH/2))]
def package(meshes):
    ns='http://schemas.microsoft.com/3dmanufacturing/core/2015/02'
    root=ET.Element('model',{'unit':'millimeter','xmlns':ns,'xml:lang':'de-DE'})
    child=ET.SubElement
    res=child(root,'resources')
    materials=child(res,'basematerials',id='1')
    for col,name in [(DARK,'Nachtblau'),(WHITE,'Weiß')]:child(materials,'base',name=name,displaycolor=col)
    for i,(name,mesh) in enumerate(meshes.items()):
        obj=child(res,'object',id=str(i+2),type='model',name=name,pid='1',pindex=str(int(name in ('Lasche','Mari-Logo'))))
        body=child(obj,'mesh')
        verts=child(body,'vertices')
        for u,y,z in mesh.vertices:child(verts,'vertex',x=f'{u:.6f}',y=f'{y:.6f}',z=f'{z:.6f}')
        tris=child(body,'triangles')
        for a,b,c in mesh.faces:child(tris,'triangle',v1=str(a),v2=str(b),v3=str(c))
    assert list(meshes)==['Boden','Deckel','Lasche','Mari-Logo']
    lid=child(res,'object',id='6',type='model',name='Deckel mit Mari-Logo')
    parts=child(lid,'components')
    for key in ('3','5'):child(parts,'component',objectid=key)
    build=child(root,'build')
    for key,x in [('2',53),('6',116),('4',163)]:
        child(build,'item',objectid=key,transform=f'1 0 0 0 1 0 0 0 1 {x} 100 0')
    with zipfile.ZipFile(ROOT/'Reiseetui.3mf','w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>')
        z.writestr('_rels/.rels','<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>')
        z.writestr('3D/3dmodel.model',ET.tostring(root,encoding='utf-8',xml_declaration=True))
def build():
    parts=models()
    assembly=cq.Assembly(name='Reiseetui')
    meshes={}
    for (name,obj),pose in zip(parts.items(),print_pose(parts)):
        assert obj.val().isValid() and len(obj.solids().vals())==1
        assembly.add(obj,name=name,color=cq.Color(WHITE if name=='Lasche' else DARK))
        cq.exporters.export(obj,str(ROOT/(name+'.step')))
        file=ROOT/('Deckel-Grundkoerper.stl' if name=='Deckel' else name+'.stl')
        cq.exporters.export(pose,str(file),tolerance=.01,angularTolerance=.085)
        mesh=trimesh.load_mesh(file)
        print(name,len(mesh.faces),mesh.bounds,mesh.volume,mesh.is_volume,flush=True)
        assert mesh.is_volume and mesh.is_watertight and len(mesh.split())==1 and abs(mesh.bounds[0,2])<.001
        meshes[name]=mesh
    assembly.export(str(ROOT/'Montage.step'))
    meshes['Mari-Logo']=export_logo()
    package(meshes)
if __name__=='__main__':build()
