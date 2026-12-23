"""Parametric Smart Rosary travel case, millimetres. Run in this directory."""
from pathlib import Path
import math
import cadquery as cq
from svgpathtools import svg2paths
from shapely.geometry import Polygon
from shapely.ops import unary_union
import trimesh
import numpy as np
from xml.etree import ElementTree as ET
import zipfile

ROOT=Path(__file__).resolve().parent
DEVICE=(37.60,45.20,15.00)
FLOOR=1.8
AIR=1.0
SIZE=54.
TOP=FLOOR+DEVICE[2]+AIR+2.2
INLAY=0.4
DARK='#152D49'
WHITE='#FFFFFF'
MARK_SCALE=0.1025

def rounded(w,d,z0,z1,r):
    return (cq.Workplane('XY').workplane(offset=z0).rect(w,d).extrude(z1-z0)
            .edges('|Z').fillet(r))
def box(x,y,z,w,d,h):
    return cq.Workplane('XY').box(w,d,h).translate((x,y,z))
def profile(x,w,pts):
    return cq.Workplane('YZ',origin=(x,0,0)).polyline(pts).close().extrude(w)
def axle(x,length,y,z,r):
    return cq.Workplane('YZ',origin=(x,y,z)).circle(r).extrude(length)
def emblem_outline():
    # Use only the six strokes of the original monogram. No disk or border.
    paths=svg2paths(str(ROOT/'monogram.svg'))[0][:6]
    shape=[]
    for path in paths:
        samples=[seg.point(i/n) for seg in path for n in [max(1,math.ceil(seg.length()/3.5))] for i in range(n)]
        shape.append(Polygon([((p.real-241)*MARK_SCALE,(222-p.imag)*MARK_SCALE) for p in samples]).buffer(0))
    return unary_union(shape).buffer(.10,quad_segs=3).simplify(.026)

def emblem():
    mark=emblem_outline()
    work=cq.Workplane('XY').workplane(offset=TOP-INLAY)
    solids=[]
    for poly in (mark.geoms if hasattr(mark,'geoms') else [mark]):
        w=work.polyline(list(poly.exterior.coords)[:-1]).close()
        for loop in poly.interiors:w=w.polyline(list(loop.coords)[:-1]).close()
        solids.append(w.extrude(INLAY).val())
    return cq.Workplane('XY').add(cq.Compound.makeCompound(solids))

# Three prints, two 1.75 mm filament pins. y+ rear, y- catch, z+ lid.
SEAM, LIP, WALL, FIT = 13.90, 1.40, 1.65, .20
SIDE, PAD, LEDGE = .20, .80, .10
REAR = (0,31.,13.7)
FRONT = (0,-31.,16.3)
STRIKE = (0,-31.,5.95)
WIDTH = 20.50
END = WIDTH/2+.30
FILAMENT = 1.75
FIXED, MOVING = 2.00, 2.10
LATCH_BORE = 2.15
LATCH_LEAD = .30  # 45° at both ends, including the first printed layer
REAR_HALF, FRONT_HALF = 20., END+4.8
HEAD_D, HEAD_DEPTH = 3.20, .65
BACK_EYES = [(-15.,12.),(3.,12.)]
def ring(lo,hi,gap=0):
    a=25.65+gap
    b=25.65-WALL-gap
    return rounded(2*a,2*a,lo,hi,a-19).cut(rounded(2*b,2*b,lo-.1,hi+.1,b-19))

def tunnel(x,w,axis,diameter,up):
    # Tangential 45° faces keep the entire circular pin envelope.
    # Print the lid upside down, the base upright and the latch on end.
    _,y,z=axis
    r=diameter/2
    bore=axle(x,w,y,z,r)
    if not up:return bore
    b=r/math.sqrt(2)
    flat=.13
    top=z+up*(2*b-flat)
    crown=profile(x,w,[(y-b,z+up*b),(y-flat,top),(y+flat,top),(y+b,z+up*b)])
    return bore.union(crown)

def pin_seat(body,axis,half,up):
    body=body.cut(tunnel(-half-.2,2*half+.4,axis,FIXED,up))
    # Shallow counterbores in the fixed end cheeks for the two upset ends.
    for x in (-half-.1,half-HEAD_DEPTH):
        body=body.cut(tunnel(x,HEAD_DEPTH+.1,axis,HEAD_D,up))
    return body

def base():
    shell=rounded(SIZE,SIZE,0,SEAM,8).edges('<Z').fillet(1.4)
    # Flared mouth, blind grip scallops, ribbon bed and side button clearance.
    inner=rounded(DEVICE[0]+2*SIDE,DEVICE[1]+2*SIDE,FLOOR,SEAM-.45,7)
    a=inner.faces('>Z').wires().val()
    b=a.offset2D(.65)[0].translate((0,0,.65))
    shell=shell.cut(inner.union(cq.Solid.makeLoft([a,b],True)))
    shell=shell.cut(axle(-23.10,46.20,0,15,10.5))
    shell=shell.cut(box(0,0,9.,42.4,11.,15.2))
    shell=shell.union(ring(SEAM-.2,SEAM+LIP).edges('>Z').chamfer(.30))
    for sign in (-1,1):
        for y in (-10.9,10.9):
            shell=shell.cut(box(sign*19.5,y,10,2.4,6.8,13))
        pad=rounded(30,10,FLOOR-.1,FLOOR+PAD,2).edges('>Z').chamfer(.25)
        shell=shell.union(pad.translate((0,sign*12.5,0)))
    # Three fixed knuckles alternate with the two lid eyes.
    for x,w in [(-20,4.7),(-2.7,5.4),(15.3,4.7)]:
        web=profile(x,w,[(26.35,3.7),(33.55,11.3),(33.55,13.7),(26.35,13.7)])
        shell=shell.union(web.union(axle(x,w,31,13.7,2.55)))
    shell=pin_seat(shell,REAR,REAR_HALF,1)
    # C3-style diagonal flats and broad supports. Leave a bridge land.
    for x in (-END-4.8,END):
        web=profile(x,4.8,[(-25.3,0),(-27.7,0),(-33.55,5.70),(-33.55,6.85),
                           (-31,8.75),(-26.3,9.3)])
        shell=shell.union(web)
    beam=axle(-14,28,-31,5.95,2.10)
    flats=box(0,-31,5.95,30,2.10*math.sqrt(2),9).rotate(STRIKE,(1,-31,5.95),45)
    beam=beam.intersect(flats).intersect(box(0,-31,6.05,30,8,4.1))
    return shell.union(beam)

def lid():
    roof=rounded(SIZE,SIZE,SEAM,TOP,8).edges('>Z').fillet(1.4)
    roof=roof.cut(rounded(38.8,45.9,12,TOP-2.2,7))
    roof=roof.cut(ring(SEAM-.5,SEAM+LIP+.25,FIT))
    # Shallow lands only at the two ends of the bezel, away from the screen.
    for sign in (-1,1):
        roof=roof.union(box(0,sign*22.4,17.90-LEDGE/2,22,1.35,.20+LEDGE))
    for x,w in BACK_EYES:
        web=profile(x,w,[(26.36,13.92),(31,13.92),(33.70,16.27),
                         (30.70,TOP),(26.36,TOP)])
        hole=tunnel(x-.1,w+.2,REAR,MOVING,-1)
        eye=web.union(axle(x,w,31,13.7,3.68)).cut(hole)
        roof=roof.union(eye)
    for x in (-END-4.8,END):
        ear=profile(x,4.8,[(-26.36,14.18),(-30.8,14.18),(-33.76,16.3),
                           (-32.0,20),(-26.36,20)])
        roof=roof.union(ear.union(axle(x,4.8,-31,16.3,2.8)))
    roof=pin_seat(roof,FRONT,FRONT_HALF,-1)
    for mark in emblem().val().Solids():roof=roof.cut(mark)
    return roof

def latch():
    # Coordinates are outward reach and height, relative to the catch.
    # 225 degree pocket and undercut follow the round C3 clasp.
    x=-WIDTH/2
    def p(d,h):return (-31-d,5.95+h)
    pocket=2.22
    a=pocket/math.sqrt(2)
    pts=[(0,10.35),(3.75,10.35),(3.75,7.6),(3.56,3.1),(3.56,-5.52),
         (1.87,-5.52),(1.60,-4.27),(.45,-3.76),
         (-.65,-3.76),(-2.35,-3.24),(-3.0,-2.36),(-2.67,-1.49),
         (-1.68,-1.49),(-a,-a)]
    path=cq.Workplane('YZ',origin=(x,0,0)).polyline([p(*v) for v in pts])
    # Relief above the cam avoids pinching its upper edge during engagement.
    relief=.42
    path=path.threePointArc(p(0,-pocket),p(pocket,0))
    path=path.lineTo(*p(pocket,relief)).threePointArc(p(a,a+relief),p(0,pocket+relief))
    for v in [(0,3.35),(1.72,4.25),(1.72,5.4),(.20,8.8)]:
        path=path.lineTo(*p(*v))
    part=path.close().extrude(WIDTH)
    for d,h,r in [(3.56,-5.52,.48),(1.87,-5.52,.40),
                  (1.60,-4.27,.50),(.45,-3.76,.70),
                  (-.65,-3.76,.6),(-2.35,-3.24,.55),(-3,-2.36,.38),
                  (-2.67,-1.49,.28),(-1.68,-1.49,.24),
                  (0,3.35,.42),(1.72,4.25,.62),(1.72,5.4,.8)]:
        y,z=p(d,h)
        edges=[e for e in part.edges('|X').vals() if abs(e.Center().y-y)+abs(e.Center().z-z)<.001]
        assert len(edges)==1,(d,h)
        try:part=part.newObject(edges).fillet(r)
        except Exception as exc:raise ValueError((d,h)) from exc
    bore=tunnel(x-.1,WIDTH+.2,FRONT,LATCH_BORE,0)
    # A short lead-in on either face leaves the working length cylindrical.
    r=LATCH_BORE/2
    for side in (-1,1):
        lead=cq.Solid.makeCone(r+LATCH_LEAD, r, LATCH_LEAD,
                                (side*WIDTH/2,*FRONT[1:]),(-side,0,0))
        bore=bore.union(lead)
    return part.union(axle(x,WIDTH,-31,16.3,3.75)).cut(bore)

def models():
    return dict(Boden=base(),Deckel=lid(),Lasche=latch())

if __name__=='__main__':
    for name,obj in models().items():
        print(name,obj.val().Volume(),obj.val().isValid(),len(obj.solids().vals()))
