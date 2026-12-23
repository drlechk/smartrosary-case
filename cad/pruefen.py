"""Offline mechanical regression for both rectangular profiles. No device I/O."""
from etui import *
from shapely import affinity as af
def turn(obj,axis,a):
    return obj.rotate(axis,(1,*axis[1:]),-a)
def check():
    parts=models()
    bottom,roof,tab=parts.values()
    for name,obj in parts.items():
        step=cq.importers.importStep(str(ROOT/(name+'.step')))
        assert step.val().isValid() and len(step.solids().vals())==1
        stl=trimesh.load_mesh(ROOT/('Deckel-Grundkoerper.stl' if name=='Deckel' else name+'.stl'))
        assert stl.is_volume and stl.is_watertight and len(stl.split())==1
        assert abs(stl.volume-obj.val().Volume())<1 and abs(step.val().Volume()-obj.val().Volume())<.01
        assert abs(stl.bounds[0,2])<.001
    pack=trimesh.load_scene(ROOT/'Reiseetui.3mf')
    from test_logo import check as check_logo
    check_logo()
    plate=sorted(pack.dump(),key=lambda m:m.volume)[1:]  # inlay shares the lid footprint
    for i,m in enumerate(plate):
        assert m.is_volume and abs(m.bounds[0,2])<1e-4
        for other in plate[i+1:]:
            assert np.any(np.abs(m.bounds.mean(0)-other.bounds.mean(0))>(m.extents+other.extents)/2)
    assert len(cq.importers.importStep(str(ROOT/'Montage.step')).solids().vals())==3
    def vol(a,b):
        return a.intersect(b).val().Volume()
    def clear(a,b,label):
        v=vol(a,b)
        assert v<1.e-6,(label,v)
    assert .18<=FIT<=.22 and WALL>=1.6 and LIP>=1.3
    assert FILAMENT==1.75 and 1.93<=FIXED<MOVING<=2.15
    assert (FIXED,MOVING,LATCH_BORE)==(2.00,2.10,2.15)
    # Check the exported mesh including the build-plate end. A 2 mm gauge
    # should fit even with 0.07 mm of extra material on each side.
    mesh=trimesh.load_mesh(ROOT/'Lasche.stl')
    for height in (.01,.15,.31,WIDTH/2,WIDTH-.31,WIDTH-.15,WIDTH-.01):
        sec=mesh.section([0,0,1],[0,0,height])
        bore=min(sec.discrete,key=lambda v: Polygon(v[:,:2]).area)
        radii=np.linalg.norm(bore[:,:2]-[10.84-FRONT[2],31.25+FRONT[1]],axis=1)
        expected=LATCH_BORE/2+max(0,LATCH_LEAD-min(height,WIDTH-height))
        assert np.max(np.abs(radii-expected))<.002 and min(radii)>1.07
    print('PASS 2.15 mm latch bore and both 0.30 mm lead-ins')
    assert abs(tab.val().BoundingBox().zmin - .43) < .001
    assert tab.val().BoundingBox().ymin >= -34.751
    # Landscape uses the same shell. Test the dimensional envelope at both ends.
    z=FLOOR+PAD
    unit=rounded(*DEVICE[:2],z,z+DEVICE[2],8)
    for dx,dy in [(0,0),(.19,.19),(-.19,-.19),(.19,-.19),(-.19,.19)]:
        u=unit.translate((dx,dy,0))
        clear(bottom,u,'seat')
        clear(roof,u,'glass')
    for s in [-1,1]:
        for y in [-10.9,10.9]:
            clear(bottom,box(19.6*s,y,9,2,6.6,10),'switch recess')
    assert vol(unit.translate((0,0,.15)),roof)>0 and vol(unit.translate((.25,0,0)),bottom)>0
    assert vol(roof.translate((.25,0,0)),bottom)>0
    print('PASS device envelope, play limits, side recesses and files')
    for a in [0,.5,1,2,3,4,5,7,9,11,13,15,20,30,45,60,75,90,110,130,150,180]:
        t=turn(tab,FRONT,a)
        clear(t,roof,('front pivot',a))
        hits=t.intersect(bottom).val()
        if hits.Volume()>1.e-6:
            assert 0<a<15
            for solid in hits.Solids():
                b=solid.BoundingBox()
                assert b.zmax<4.6 and b.zmin>3.9 and b.ymax<-28.5
        elif a in (4,7,9):raise AssertionError('missing detent')
    for a in [0,.25,.5,1,1.5,2,3,4,5,6,8,10,12,15,25,40,60,90,110,130,150,180]:
        d=turn(roof,REAR,a)
        clear(d,bottom,('hinge',a))
        clear(d,unit,('screen',a))
        clear(turn(turn(tab,FRONT,42),REAR,a),bottom,('open clasp',a))
    print('PASS clasp swing and opening to 180 deg at sampled angles')
    # A full-length gauge tests the swept volume of a straight insertion
    # from either end. Confirm captive rings with and without the pin heads.
    for axis,half,fixed,free,nfixed,nfree in [
        (REAR,REAR_HALF,bottom,roof,3,2),(FRONT,FRONT_HALF,roof,tab,2,1)]:
        _,y,h=axis
        def pin(d):return axle(-36,72,y,h,d/2)
        for obj,d,n in ((fixed,FIXED,nfixed),(free,LATCH_BORE if axis==FRONT else MOVING,nfree)):
            clear(obj,pin(d-.01),'coaxial fit')
            assert len(obj.intersect(pin(d+.05)).solids().vals())==n
            assert vol(obj.translate((0,.6,0)),pin(FILAMENT))>0
        for sign in (-1,1):
            # A 2.7 mm mushroom fits in its seat but cannot pass the cheek.
            head=axle(half-.55 if sign==1 else -half-.15,.7,y,h,1.35)
            clear(head,fixed,'recess')
            assert vol(head.translate((-sign*.5,0,0)),fixed)>0
        print('PASS 1.75 mm pin, alternating barrels and retaining heads',round(2*half,2))
    clear(axle(-36,72,*FRONT[1:],FILAMENT/2),bottom,'front path')
    clear(axle(-36,72,*REAR[1:],FILAMENT/2),tab,'back path')
    # Both pieces can be lowered into position before inserting the pins.
    for dist in [0,.5,2,5,10,20]:
        clear(roof.translate((0,0,dist)),bottom,'lid assembly')
        t=turn(tab,FRONT,90).translate((0,0,dist))
        clear(t,roof,'latch assembly')
        clear(t,bottom,'latch approach')
    print('PASS assembly before pinning')
    sec=trimesh.load_mesh(ROOT/'Lasche.stl').section([0,0,1],[0,0,10.1])
    hook=Polygon([(.25-y,10.84-x) for x,y,z in max(sec.discrete,key=lambda v: Polygon(v[:,:2]).area)])
    sec=trimesh.load_mesh(ROOT/'Boden.stl').section([1,0,0],[.1,0,0])
    beam=next(p for v in sec.discrete if (p:=Polygon([(-31-y,z) for x,y,z in v])).centroid.x>-2)
    assert hook.is_valid and beam.is_valid and not hook.intersects(beam)
    flex=[]
    for a in np.arange(0,16,.1):
        jaw=af.rotate(hook.intersection(Polygon([(-6,0),(6,0),(6,5),(-6,5)])),a,origin=(0,16.3))
        lo,hi=0,.85
        for _ in range(13):
            mid=(lo+hi)/2
            test=af.translate(jaw,yoff=-mid)
            if test.intersects(beam):lo=mid
            else:hi=mid
        assert not af.translate(af.rotate(hook,a,origin=(0,16.3)),yoff=-hi-.0001).intersects(beam)
        flex.append(hi)
    print('Nominal rigid vertical relief at nose (mm)',round(max(flex),3),'at',np.argmax(flex)/10,'deg')
    assert .28<max(flex)<.55 and max(flex[148:])<.001
if __name__=='__main__':check()
