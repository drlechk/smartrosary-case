"""Render the print meshes, in millimetres. Run after bauen.py."""
from pathlib import Path
import vtk
from etui import FRONT, REAR, TOP, WIDTH, FILAMENT
from vtk.util.numpy_support import numpy_to_vtk
import numpy as np
import trimesh

root=Path(__file__).parent
out=root.parent/'design'
for opened in [False,True]:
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
        p.SetAmbient(.32)
        p.SetDiffuse(.70)
        p.SetSpecular(.18)
        p.SetSpecularPower(34)
        scene.AddActor(actor)
    def rotate(m,a,axis=(1,0,0),point=(0,0,0)):
        m.apply_transform(trimesh.transformations.rotation_matrix(np.deg2rad(a),axis,point))
    for name in ['Boden','Deckel-Grundkoerper','Mari-Logo','Lasche']:
        mesh=trimesh.load_mesh(root/(name+'.stl'))
        if name=='Lasche':
            mesh.apply_translation([-10.84,-31.25,-WIDTH/2])
            rotate(mesh,90,(0,1,0))
            if opened:rotate(mesh,-95,point=FRONT)
        elif name!='Boden':
            rotate(mesh,180)
            mesh.apply_translation([0,0,TOP])
        if opened and name!='Boden':rotate(mesh,-105,point=REAR)
        draw(mesh,(.12,.29,.49) if name in ['Boden','Deckel-Grundkoerper'] else (.96,.965,.97))
    for axis,length in [(FRONT,30.7),(REAR,40)]:
        pin=trimesh.creation.cylinder(radius=FILAMENT/2,height=length,sections=64)
        rotate(pin,90,(0,1,0))
        pin.apply_translation(axis)
        if opened and axis==FRONT:rotate(pin,-105,point=REAR)
        draw(pin,(.94,.76,.44))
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
    window.Render()
    grab=vtk.vtkWindowToImageFilter()
    grab.SetInput(window)
    grab.SetInputBufferTypeToRGBA()
    grab.ReadFrontBufferOff()
    grab.Update()
    writer=vtk.vtkPNGWriter()
    writer.SetFileName(str(out/('open.png' if opened else 'case.png')))
    writer.SetInputConnection(grab.GetOutputPort())
    writer.Write()
    window.Finalize()
