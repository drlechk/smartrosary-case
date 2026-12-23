"""Render transparent assembly views directly from the published meshes (mm)."""
from pathlib import Path
import vtk
from etui import FRONT, REAR, TOP, WIDTH, FILAMENT
from vtk.util.numpy_support import numpy_to_vtk
import numpy as np
import trimesh

root=Path(__file__).parent
out=root.parent/'design'
# Close-ups share physical pivot points, with the latch held out horizontally.
# (camera direction, focus, parallel half-height)
views = {
    'case': None, 'open': None,
    'parts': ((42,-115,75),(0,-5,18),47),
    'inlay': ((24,-56,108),(0,0,20),40),
    'plate': ((22,-70,104),(-9,0,5),67),
    'bridge': ((53,-105,39),(0,-30,6),17),
    'hinge': ((-72,108,52),(-10,30,13),24),
    'align': ((64,-98,83),(0,-37,15),20),
    'insert': ((64,-98,83),(8,-35,15),23),
    'fold': ((83,-102,39),(0,-33,12),17),
    'secure': ((85,-90,42),(11,-31,15),10),
}
for view, camera in views.items():
    opened = view == 'open'
    assembly = view in ('case','open','align','insert','fold','secure')
    scene=vtk.vtkRenderer()
    window=vtk.vtkRenderWindow()
    window.SetOffScreenRendering(True)
    window.SetAlphaBitPlanes(1)
    window.SetMultiSamples(8)
    window.AddRenderer(scene)
    window.SetSize(1440,1080)
    scene.SetBackgroundAlpha(0)
    def draw(mesh,color):
        points=vtk.vtkPoints()
        points.SetData(numpy_to_vtk(np.array(mesh.vertices),deep=True))
        data=vtk.vtkPolyData()
        data.SetPoints(points)
        cells=vtk.vtkCellArray()
        for f in mesh.faces:cells.InsertNextCell(3,f)
        data.SetPolys(cells)
        normal=vtk.vtkPolyDataNormals()
        normal.SetInputData(data)
        normal.SetFeatureAngle(40)
        mapper=vtk.vtkPolyDataMapper()
        mapper.SetInputConnection(normal.GetOutputPort())
        actor=vtk.vtkActor()
        actor.SetMapper(mapper)
        p=actor.GetProperty()
        p.SetColor(*color)
        p.SetInterpolationToPhong()
        p.SetAmbient(.37 if camera else .32)
        p.SetDiffuse(.82 if camera else .70)
        p.SetSpecular(.18)
        p.SetSpecularPower(34)
        scene.AddActor(actor)
    def rotate(m,a,axis=(1,0,0),point=(0,0,0)):
        m.apply_transform(trimesh.transformations.rotation_matrix(np.deg2rad(a),axis,point))
    for name in ['Boden','Deckel-Grundkoerper','Mari-Logo','Lasche']:
        mesh = trimesh.load_mesh(root.parent/'models'/(name+'.stl'))
        if view == 'plate':
            x = {'Boden':-58, 'Lasche':52}.get(name,5)
            mesh.apply_translation([x,0,0])
        elif name == 'Lasche':
            if not assembly and view != 'parts':
                continue
            mesh.apply_translation([-10.84,-31.25,-WIDTH/2])
            rotate(mesh,90,(0,1,0))
            angle = {'open':-95,'align':-90,'insert':-90,'fold':-45,'parts':-90}.get(view,0)
            rotate(mesh,angle,point=FRONT)
            if view == 'align':
                mesh.apply_translation([0,-11,0])
            if view == 'parts':
                mesh.apply_translation([0,-10,0])
        elif name != 'Boden':
            if view == 'bridge':
                continue
            rotate(mesh,180)
            mesh.apply_translation([0,0,TOP])
            if view == 'parts':
                mesh.apply_translation([0,0,21])
        elif view == 'inlay':
            continue
        if opened and name!='Boden':
            rotate(mesh,-105,point=REAR)
        draw(mesh,(.12,.29,.49) if name in ['Boden','Deckel-Grundkoerper'] else (.96,.965,.97))
    for axis,length in [(FRONT,33),(REAR,42)]:
        if axis == FRONT and view in ('hinge','align'):
            continue
        if not assembly and view != 'hinge':
            continue
        if camera is None:
            length = 30.7 if axis == FRONT else 40
        pin=trimesh.creation.cylinder(radius=FILAMENT/2,height=length,sections=64)
        rotate(pin,90,(0,1,0))
        pin.apply_translation(axis)
        if view == 'insert' and axis == FRONT:
            pin.apply_translation([17,0,0])
        if view == 'hinge':
            pin.apply_translation([-22,0,0])
        if opened and axis==FRONT:
            rotate(pin,-105,point=REAR)
        draw(pin,(.94,.76,.44) if camera is None else (1,.55,.08))
    lights=vtk.vtkLightKit()
    lights.SetKeyLightIntensity(.9)
    lights.SetKeyToFillRatio(2)
    lights.AddLightsToRenderer(scene)
    cam=scene.GetActiveCamera()
    cam.SetPosition(76,-110,90)
    cam.SetViewUp(0,0,1)
    cam.ParallelProjectionOn()
    scene.ResetCamera()
    cam.Zoom(1.11 if opened else 1.38)
    if camera:
        direction, focus, scale = camera
        cam.SetPosition(*(np.add(direction,focus)))
        cam.SetFocalPoint(*focus)
        cam.SetParallelScale(scale)
        scene.ResetCameraClippingRange()
    window.Render()
    grab=vtk.vtkWindowToImageFilter()
    grab.SetInput(window)
    grab.SetInputBufferTypeToRGBA()
    grab.ReadFrontBufferOff()
    grab.Update()
    writer=vtk.vtkPNGWriter()
    writer.SetFileName(str(out/(view+'.png')))
    writer.SetInputConnection(grab.GetOutputPort())
    writer.Write()
    window.Finalize()
