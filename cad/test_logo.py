"""Offline regression for a two-filament lid exported as one STL."""
from etui import *
def check_stl(path):
    mesh=trimesh.load_mesh(path)
    solids=sorted(mesh.split(only_watertight=False),key=lambda p:p.volume)
    assert len(solids)==2 and all(m.is_volume and m.is_watertight for m in solids),path
    inlay,body=solids
    original=trimesh.load_mesh(ROOT/'Deckel-Grundkoerper.stl')
    assert abs(body.volume-original.volume)<.05 and len(body.faces)==len(original.faces)
    assert abs(inlay.bounds[0,2])<.0001 and abs(inlay.bounds[1,2]-.39)<.0001
    assert abs(inlay.volume-131.67)<.1
    offset=(body.bounds-original.bounds).mean(axis=0)
    for z in (.1,.3):
        sec=inlay.section([0,0,1],[0,0,z])
        area=Polygon()
        for loop in sec.discrete:
            area=area.symmetric_difference(Polygon([(x-offset[0],offset[1]-y) for x,y,_ in loop]))
        cut=emblem_outline()
        assert cut.contains(area) and area.area/cut.area>.99
    assert inlay.section([0,0,1],[0,0,.5]) is None
    print('PASS',path.name,'2 closed bodies, logo aligned and filled at 0.1 and 0.3 mm')
def check():
    check_stl(ROOT/'Deckel.stl')
    parts=trimesh.load_scene(ROOT/'Reiseetui.3mf').dump()
    assert len(parts)==4 and all(m.is_volume for m in parts)
    logo,tab,lid,base=sorted(parts,key=lambda m:m.volume)
    assert np.allclose((logo.bounds.mean(axis=0)-lid.bounds.mean(axis=0))[:2],[-.00342941,.40326452],atol=.0001)
    assert abs(logo.volume-131.67)<.1
    print('PASS 3MF lid and white inlay share a print position')
if __name__=='__main__':check()
