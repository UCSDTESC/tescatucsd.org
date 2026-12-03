"""
Renders three strips of masking tape, seen from straight above, for the taped posters and funding photos.

    /Applications/Blender.app/Contents/MacOS/Blender -b -P design/blender/tape.py
    for n in 1 2 3; do cwebp -q 86 -resize 400 0 design/blender/out/tape-$n.png -o public/home/render/tape-$n.webp; done

Each strip is 3.7 units long and 1 wide; the camera sees 4.4 by 1.6, which leaves room for the shadow.
"""
import bpy, bmesh, random, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import new_scene, area, camera, shadow_catcher

L, W = 3.7, 1.0
for n in (1, 2, 3):
    scene = new_scene(f"tape-{n}.png", 880, 320, samples=200)
    scene.world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.5, 0.5, 0.5, 1)
    scene.world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.6
    random.seed(n * 7)

    # a strip cut into a fine grid, so the ends can be torn and the paper can wrinkle
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=120, y_subdivisions=36, size=1)
    tape = bpy.context.object
    tape.scale = (L, W, 1)
    bpy.ops.object.transform_apply(scale=True)
    bm = bmesh.new(); bm.from_mesh(tape.data)
    rows = {}
    for v in bm.verts:
        rows.setdefault(round(v.co.y, 4), []).append(v)
    jag_l = jag_r = 0.0
    for y in sorted(rows):
        jag_l = max(-0.07, min(0.07, jag_l + random.uniform(-0.035, 0.035)))
        jag_r = max(-0.07, min(0.07, jag_r + random.uniform(-0.035, 0.035)))
        for v in rows[y]:
            t = (v.co.x + L / 2) / L  # 0 at the left end, 1 at the right end
            v.co.x += jag_l * (1 - t) ** 6 * 12 * 0.09 + jag_r * t ** 6 * 12 * 0.09
    bm.to_mesh(tape.data); bm.free()
    bpy.ops.object.shade_smooth()

    tex = bpy.data.textures.new("wrinkle", "CLOUDS")
    tex.noise_scale = 0.9
    disp = tape.modifiers.new("wrinkle", "DISPLACE")
    disp.texture = tex; disp.strength = 0.03; disp.mid_level = 0.0; disp.texture_coords = "GLOBAL"  # mid_level 0: the paper only lifts, it never dips under the table
    empty_off = (n * 3.1, n * 1.7, 0)
    tape.location = (0, 0, 0.006)

    mat = bpy.data.materials.new("tape"); mat.use_nodes = True
    nt = mat.node_tree; bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.78, 0.70, 0.50, 1)
    bsdf.inputs["Roughness"].default_value = 0.62
    bsdf.inputs["Alpha"].default_value = 0.9
    # crepe paper: fine ridges across the strip
    wave = nt.nodes.new("ShaderNodeTexWave")
    wave.inputs["Scale"].default_value = 26; wave.inputs["Distortion"].default_value = 3.5
    wave.inputs["Detail"].default_value = 2
    coord = nt.nodes.new("ShaderNodeTexCoord"); mapping = nt.nodes.new("ShaderNodeMapping")
    mapping.inputs["Location"].default_value = empty_off
    nt.links.new(coord.outputs["Object"], mapping.inputs["Vector"])
    nt.links.new(mapping.outputs["Vector"], wave.inputs["Vector"])
    bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.6
    nt.links.new(wave.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    tape.data.materials.append(mat)

    shadow_catcher()
    area(scene, "key", (-1.5, 1.2, 2.2), (-25, -30, 0), (3, 2), 60)
    camera(scene, (0, 0, 5), ortho=4.4)
    bpy.ops.render.render(write_still=True)
