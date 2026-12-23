"""Render transparent assembly views directly from the published meshes (mm)."""
import argparse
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


def ease(t):
    t = np.clip(t, 0, 1)
    return t * t * (3 - 2 * t)


def render(view, camera, progress=None, framing=None, *, measure=False):
    opened = view == 'open'
    moving = progress is not None
    lid = ease((progress - .20) / .80) if moving else float(opened)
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
            if moving:
                angle = -95 * ease(progress / .28)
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
        if lid and name!='Boden':
            rotate(mesh,-105*lid,point=REAR)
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
        if lid and axis==FRONT:
            rotate(pin,-105*lid,point=REAR)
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
    if measure:
        pose = np.array([*cam.GetFocalPoint(), cam.GetParallelScale()])
        window.Finalize()
        return pose
    if moving:
        # Pull back as the latch releases, then follow the lifting lid.
        start, end = framing
        focus = start[:3] + (end[:3]-start[:3]) * ease((progress-.17)/.82)
        cam.SetPosition(*(np.add((76,-110,90),focus)))
        cam.SetFocalPoint(*focus)
        cam.SetParallelScale(start[3] + (end[3]-start[3]) * ease(progress/.85))
        scene.ResetCameraClippingRange()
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
    if moving:
        from vtk.util.numpy_support import vtk_to_numpy
        pixels = vtk_to_numpy(grab.GetOutput().GetPointData().GetScalars())
        rgba = pixels.reshape(1080,1440,4)[::-1].copy()
        window.Finalize()
        return rgba
    writer=vtk.vtkPNGWriter()
    writer.SetFileName(str(out/(view+'.png')))
    writer.SetInputConnection(grab.GetOutputPort())
    writer.Write()
    window.Finalize()


def motion():
    from PIL import Image
    # Match the field of view of the existing high resolution endpoint images.
    framing = [render(view, None, measure=True) for view in ('case','open')]
    width, height = 672, 504
    sheet = Image.new("RGBA", (6*width,6*height))
    for i in range(36):
        rgba = render('case', None, i/35, framing)
        frame = Image.fromarray(rgba).resize((width,height), Image.Resampling.LANCZOS)
        bounds = frame.getbbox()
        if not bounds or min(bounds[:2]) <= 0 or bounds[2] >= width or bounds[3] >= height:
            raise ValueError(f'Empty or clipped case at frame {i}: {bounds}')
        sheet.paste(frame, (i%6*width,i//6*height))
    sheet.save(out/'case-motion.webp', quality=92, method=6)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--motion', action='store_true', help='Render only the opening sequence')
    if parser.parse_args().motion:
        motion()
    else:
        for name, camera in views.items():
            render(name, camera)
