"""
Renders the laptop lid behind the stickers in the "What our teams pulled off" section (HomeWins.tsx).

Run it from the project folder:
    /Applications/Blender.app/Contents/MacOS/Blender -b -P design/blender/laptop_lid.py
It writes design/blender/out/laptop-lid.png (transparent background). Turn that into the WebP the site loads:
    cwebp -q 88 design/blender/out/laptop-lid.png -o public/home/render/laptop-lid.webp

The lid is 3 units wide and 2 tall (the same 3:2 shape as `.lid` in accomplishments.css) and the camera sees
3.5 by 2.5 units, so there is room around the lid for its shadow. If you change either size, change the
`.lid-img` numbers in accomplishments.css too.
"""
import bpy, math, os

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out", "laptop-lid.png")
LID_W, LID_H, THICK = 3.0, 2.0, 0.045
VIEW_W, VIEW_H = 3.5, 2.5
PX_W = 2100

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 400
scene.cycles.use_denoising = True
try:
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "METAL"
    prefs.get_devices()
    for d in prefs.devices:
        d.use = True
    scene.cycles.device = "GPU"
except Exception:
    pass
scene.render.film_transparent = True
scene.render.resolution_x = PX_W
scene.render.resolution_y = int(PX_W * VIEW_H / VIEW_W)
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "Standard"
scene.render.filepath = OUT

# the lid: a flat slab with round corners (3.4% of its width, like the CSS) and a rolled edge
bpy.ops.mesh.primitive_plane_add(size=1)
lid = bpy.context.object
lid.scale = (LID_W, LID_H, 1)
bpy.ops.object.transform_apply(scale=True)
corner = LID_W * 0.034
bev = lid.modifiers.new("corners", "BEVEL")
bev.affect = "VERTICES"; bev.width = corner; bev.segments = 24
solid = lid.modifiers.new("thick", "SOLIDIFY")
solid.thickness = THICK; solid.offset = -1
edge = lid.modifiers.new("edge", "BEVEL")
edge.width = 0.016; edge.segments = 8; edge.limit_method = "ANGLE"; edge.angle_limit = math.radians(60)
bpy.ops.object.shade_smooth()
lid.location.z = THICK

# space-gray aluminum: bead-blasted, so the roughness has a very fine grain
mat = bpy.data.materials.new("aluminum")
mat.use_nodes = True
nt = mat.node_tree
bsdf = nt.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (0.115, 0.122, 0.135, 1)
bsdf.inputs["Metallic"].default_value = 1.0
bsdf.inputs["Roughness"].default_value = 0.46
noise = nt.nodes.new("ShaderNodeTexNoise")
noise.inputs["Scale"].default_value = 900
noise.inputs["Detail"].default_value = 2
bump = nt.nodes.new("ShaderNodeBump")
bump.inputs["Strength"].default_value = 0.07
bump.inputs["Distance"].default_value = 0.002
nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
lid.data.materials.append(mat)

# the desk only catches the lid's shadow; it is not drawn itself
bpy.ops.mesh.primitive_plane_add(size=20)
desk = bpy.context.object
desk.is_shadow_catcher = True

# light: one big soft window up and to the left (the bright patch on the lid), a weak fill from the right
def area(name, loc, rot, size, power, color=(1, 1, 1)):
    data = bpy.data.lights.new(name, "AREA")
    data.shape = "RECTANGLE"; data.size = size[0]; data.size_y = size[1]
    data.energy = power; data.color = color
    ob = bpy.data.objects.new(name, data)
    ob.location = loc; ob.rotation_euler = [math.radians(a) for a in rot]
    scene.collection.objects.link(ob)
area("window", (-1.6, 1.5, 3.2), (-22, -24, 0), (4.0, 3.0), 150)
area("fill", (2.6, -1.4, 2.6), (24, 38, 0), (2.5, 2.5), 34, (0.86, 0.92, 1))
world = bpy.data.worlds.new("w"); scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.05, 0.055, 0.065, 1)
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 1.0

# camera: straight down, no perspective, so the sticker positions (percentages of the lid) stay exact
cam_data = bpy.data.cameras.new("cam")
cam_data.type = "ORTHO"; cam_data.ortho_scale = VIEW_W
cam = bpy.data.objects.new("cam", cam_data)
cam.location = (0, 0, 6)
scene.collection.objects.link(cam)
scene.camera = cam

os.makedirs(os.path.dirname(OUT), exist_ok=True)
bpy.ops.render.render(write_still=True)
