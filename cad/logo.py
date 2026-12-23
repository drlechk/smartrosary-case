"""Generate the printable white inlay and multi-body STL in lid coordinates."""
from etui import *
def inlay():
    # Keep STL shells separable after a slicer welds equal vertices.
    # A 10 micron perimeter clearance is smaller than a normal extrusion line.
    face=emblem_outline()
    poly=face.buffer(-.01,join_style='mitre')
    assert poly.geom_type=='Polygon' and len(poly.interiors)==len(face.interiors)
    wp=cq.Workplane('XY').polyline(list(poly.exterior.coords)[:-1]).close()
    for ring in poly.interiors:wp=wp.polyline(list(ring.coords)[:-1]).close()
    height=INLAY-.01  # Keep Layerling from welding the inlay to the roof on STL export.
    return wp.extrude(height).rotate((0,0,0),(1,0,0),180).translate((0,0,height))
def export_logo():
    cq.exporters.export(inlay(),str(ROOT/'Mari-Logo.stl'),tolerance=.01,angularTolerance=.085)
    lid,logo=[trimesh.load_mesh(ROOT/f) for f in ('Deckel-Grundkoerper.stl','Mari-Logo.stl')]
    combo=trimesh.util.concatenate([lid,logo])
    combo.export(ROOT/'Deckel.stl')
    return logo

if __name__=='__main__':export_logo()
