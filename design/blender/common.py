"""Shared setup for the render scripts in this folder: Cycles on the GPU, a transparent background, PNG output."""
import bpy, math, os

HERE = os.path.dirname(os.path.abspath(__file__))

def new_scene(out_name, px_w, px_h, samples=300):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    try:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        prefs.compute_device_type = "METAL"  # on Windows with an NVIDIA card, change this to "OPTIX"
        prefs.get_devices()
        for d in prefs.devices:
            d.use = True
        scene.cycles.device = "GPU"
    except Exception:
        pass
    scene.render.film_transparent = True
    scene.render.resolution_x = px_w
    scene.render.resolution_y = px_h
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.view_settings.view_transform = "Standard"
    scene.render.filepath = os.path.join(HERE, "out", out_name)
    os.makedirs(os.path.join(HERE, "out"), exist_ok=True)
    world = bpy.data.worlds.new("w"); scene.world = world
    world.use_nodes = True
    return scene

def area(scene, name, loc, rot, size, power, color=(1, 1, 1)):
    data = bpy.data.lights.new(name, "AREA")
    data.shape = "RECTANGLE"; data.size = size[0]; data.size_y = size[1]
    data.energy = power; data.color = color
    ob = bpy.data.objects.new(name, data)
    ob.location = loc; ob.rotation_euler = [math.radians(a) for a in rot]
    scene.collection.objects.link(ob)
    return ob

def camera(scene, loc, rot=(0, 0, 0), ortho=None, lens=85):
    data = bpy.data.cameras.new("cam")
    if ortho:
        data.type = "ORTHO"; data.ortho_scale = ortho
    else:
        data.lens = lens
    cam = bpy.data.objects.new("cam", data)
    cam.location = loc; cam.rotation_euler = [math.radians(a) for a in rot]
    scene.collection.objects.link(cam)
    scene.camera = cam
    return cam

def shadow_catcher(z=0):
    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, z))
    bpy.context.object.is_shadow_catcher = True
