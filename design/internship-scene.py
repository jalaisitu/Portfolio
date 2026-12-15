"""3D illustration for the portfolio's Experience section.

A toy desk: a laptop with a booking calendar (the staff web app), a phone
with app cards (the mobile apps), a dumbbell (it is a gym), a cloud linked
to the phone by dots (AWS), a red apple and a few sparkles. No text, so it
works in every language.

Two styles:
  ink   (default) manga ink: paper white, screentone dots that grow in the
        shadows, solid black, red seal accents and brush outlines (EEVEE +
        Freestyle). This is the one on the site.
  clay  the earlier soft clay toy look in the portfolio greens (Cycles).

Run (Blender 5.x):
  blender --background --factory-startup --python design/internship-scene.py -- out.png [samples] [width height] [--style=clay]
"""

import math
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
STYLE = "ink"
for flag in [a for a in argv if a.startswith("--style=")]:
    STYLE = flag.split("=", 1)[1]
    argv.remove(flag)
OUT = argv[0] if argv else "/tmp/internship.png"
SAMPLES = int(argv[1]) if len(argv) > 1 else 96
RES = (int(argv[2]), int(argv[3])) if len(argv) > 3 else (1200, 1100)
INK_STYLE = STYLE == "ink"


# ---------------------------------------------------------------- scene reset
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def srgb(hex_colour):
    """Hex sRGB to linear RGBA, which is what Blender's colour sockets expect."""
    hex_colour = hex_colour.lstrip("#")
    out = []
    for i in (0, 2, 4):
        c = int(hex_colour[i : i + 2], 16) / 255
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return (*out, 1.0)


_materials = {}

# ------------------------------------------------------------ ink materials
# Every clay material has an ink stand-in: a base colour plus a screentone
# density. Lighting turns into dots: lit faces keep their base tone, faces
# turning away from the sun and cast shadows get bigger dots, as in a manga
# panel. "flat" ignores the light (the screens).
PAPER = "#f7f3e8"
INK_BLACK = "#1d1a17"
SEAL_RED = "#c73e2e"
INK_TONES = {
    "cream": (PAPER, 0.0),
    "cream-dark": (PAPER, 0.22),
    "ink": (INK_BLACK, 0.0),
    "screen": (INK_BLACK, "flat"),
    "green": (PAPER, 0.5),
    "green-dark": (PAPER, 0.72),
    "mint": (PAPER, 0.0),
    "mint-soft": (PAPER, 0.12),
    "peach": (SEAL_RED, 0.0),
    "sun": (PAPER, 0.32),
    "metal": (PAPER, 0.08),
    "cloud": (PAPER, 0.0),
    "pot": (PAPER, 0.58),
    "soil": (INK_BLACK, 0.0),
    "apple": (SEAL_RED, 0.0),
    "apple-leaf": (INK_BLACK, 0.0),
}
# Screentone cell in rendered pixels; never under 5 px, so a small render
# keeps crisp dots instead of a grey blur.
CELL = max(5.0, 9.0 * RES[0] / 1600)
LIT, SHADE = 0.62, 0.16  # light levels where the dots start and where they are full


def _node(tree, kind, **inputs):
    node = tree.nodes.new(kind)
    for key, value in inputs.items():
        if key in ("operation", "blend_type", "data_type", "clamp"):
            setattr(node, key, value)
        else:
            node.inputs[key].default_value = value
    return node


def _math(tree, operation, a, b=None, c=None):
    node = tree.nodes.new("ShaderNodeMath")
    node.operation = operation
    for index, value in enumerate((a, b, c)):
        if value is None:
            continue
        if isinstance(value, (int, float)):
            node.inputs[index].default_value = value
        else:
            tree.links.new(value, node.inputs[index])
    return node.outputs[0]


def _screentone(tree, darkness, tone, radius_scale=1.0):
    """Mask that is 1 inside a dot. Dot size grows with tone and darkness."""
    coords = tree.nodes.new("ShaderNodeTexCoord")
    scale = _node(tree, "ShaderNodeVectorMath", operation="MULTIPLY")
    scale.inputs[1].default_value = (RES[0] / CELL, RES[1] / CELL, 0)
    tree.links.new(coords.outputs["Window"], scale.inputs[0])
    turn = tree.nodes.new("ShaderNodeVectorRotate")
    turn.rotation_type = "Z_AXIS"
    turn.inputs["Angle"].default_value = math.radians(45)
    tree.links.new(scale.outputs[0], turn.inputs["Vector"])
    cell = _node(tree, "ShaderNodeVectorMath", operation="FRACTION")
    tree.links.new(turn.outputs[0], cell.inputs[0])
    centre = _node(tree, "ShaderNodeVectorMath", operation="SUBTRACT")
    centre.inputs[1].default_value = (0.5, 0.5, 0)
    tree.links.new(cell.outputs[0], centre.inputs[0])
    length = _node(tree, "ShaderNodeVectorMath", operation="LENGTH")
    tree.links.new(centre.outputs[0], length.inputs[0])
    density = _math(tree, "MULTIPLY_ADD", darkness, 1 - tone, tone)
    radius = _math(tree, "MULTIPLY", _math(tree, "POWER", density, 0.5), 0.6 * radius_scale)
    return _math(tree, "LESS_THAN", length.outputs["Value"], radius)


def _light_level(tree):
    diffuse = _node(tree, "ShaderNodeBsdfDiffuse", Color=(1, 1, 1, 1))
    to_rgb = tree.nodes.new("ShaderNodeShaderToRGB")
    tree.links.new(diffuse.outputs[0], to_rgb.inputs[0])
    grey = tree.nodes.new("ShaderNodeRGBToBW")
    tree.links.new(to_rgb.outputs["Color"], grey.inputs[0])
    darkness = tree.nodes.new("ShaderNodeMapRange")
    darkness.clamp = True
    darkness.inputs["From Min"].default_value = LIT
    darkness.inputs["From Max"].default_value = SHADE
    tree.links.new(grey.outputs[0], darkness.inputs["Value"])
    return grey.outputs[0], darkness.outputs["Result"]


def ink_mat(name, base_hex, tone):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    tree = m.node_tree
    tree.nodes.clear()
    out = tree.nodes.new("ShaderNodeOutputMaterial")
    emit = tree.nodes.new("ShaderNodeEmission")
    tree.links.new(emit.outputs[0], out.inputs["Surface"])
    base = srgb(base_hex)
    if tone == "flat":
        emit.inputs["Color"].default_value = base
        return m
    level, darkness = _light_level(tree)
    colour = _node(tree, "ShaderNodeMix", data_type="RGBA")
    colour.inputs["A"].default_value = base
    if base_hex == INK_BLACK:
        # Solid black has no room for dots: the sunlit side gets a grey sheen.
        colour.inputs["B"].default_value = srgb("#5d554d")
        tree.links.new(_math(tree, "GREATER_THAN", level, 0.9), colour.inputs["Factor"])
    else:
        ink = [0.85 * i + 0.15 * b for i, b in zip(srgb(INK_BLACK), base)]
        colour.inputs["B"].default_value = (*ink[:3], 1)
        tree.links.new(_screentone(tree, darkness, tone), colour.inputs["Factor"])
    tree.links.new(colour.outputs["Result"], emit.inputs["Color"])
    return m


def floor_mat():
    """Invisible floor that only shows its cast shadows, as screentone."""
    m = bpy.data.materials.new("floor-tone")
    m.use_nodes = True
    # Blended, not dithered: dithered transparency is decided before the
    # lights are known, so the dots would cover the whole floor.
    m.surface_render_method = "BLENDED"
    tree = m.node_tree
    tree.nodes.clear()
    out = tree.nodes.new("ShaderNodeOutputMaterial")
    _, darkness = _light_level(tree)
    dots = _screentone(tree, darkness, 0.0, 0.85)
    mix = tree.nodes.new("ShaderNodeMixShader")
    tree.links.new(dots, mix.inputs["Fac"])
    tree.links.new(tree.nodes.new("ShaderNodeBsdfTransparent").outputs[0], mix.inputs[1])
    emit = _node(tree, "ShaderNodeEmission", Color=srgb("#3a3430"))
    tree.links.new(emit.outputs[0], mix.inputs[2])
    tree.links.new(mix.outputs[0], out.inputs["Surface"])
    return m


def mat(name, hex_colour, rough=0.5, coat=0.0, emit=0.0):
    key = (name, hex_colour, rough, coat, emit)
    if key in _materials:
        return _materials[key]
    if INK_STYLE:
        _materials[key] = ink_mat(name, *INK_TONES[name])
        return _materials[key]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = srgb(hex_colour)
    bsdf.inputs["Roughness"].default_value = rough
    if coat:
        bsdf.inputs["Coat Weight"].default_value = coat
        bsdf.inputs["Coat Roughness"].default_value = 0.15
    if emit:
        bsdf.inputs["Emission Color"].default_value = srgb(hex_colour)
        bsdf.inputs["Emission Strength"].default_value = emit
    _materials[key] = m
    return m


# Portfolio palette plus two soft accents for a toy feel.
CREAM = mat("cream", "#f3efe2", 0.45)
CREAM_DARK = mat("cream-dark", "#e2dccb", 0.5)
INK = mat("ink", "#223e32", 0.55)
SCREEN = mat("screen", "#1c3329", 0.35, emit=0.15)
GREEN = mat("green", "#3f7a5c", 0.42, coat=0.3)
GREEN_DARK = mat("green-dark", "#2b5a44", 0.45, coat=0.3)
MINT = mat("mint", "#c2d8a9", 0.45, emit=0.05)
MINT_SOFT = mat("mint-soft", "#e3edd6", 0.45)
PEACH = mat("peach", "#f2a983", 0.45, coat=0.2)
SUN = mat("sun", "#f3d27c", 0.4, coat=0.3)
METAL = mat("metal", "#d9ddd5", 0.25)
CLOUD = mat("cloud", "#e4eed8", 0.6)
POT = mat("pot", "#e9967a", 0.5, coat=0.15)
SOIL = mat("soil", "#3b3026", 0.8)


def finish(obj, material, bevel=None, segments=8, parent=None, loc=(0, 0, 0), rot=(0, 0, 0)):
    for poly in obj.data.polygons:
        poly.use_smooth = True
    if bevel:
        mod = obj.modifiers.new("bevel", "BEVEL")
        mod.width = bevel
        mod.segments = segments
        mod.limit_method = "ANGLE"
        mod.angle_limit = math.radians(40)
        mod.harden_normals = True
    obj.data.materials.append(material)
    if parent:
        obj.parent = parent
    obj.location = loc
    obj.rotation_euler = rot
    return obj


def rbox(name, size, material, loc=(0, 0, 0), bevel=0.06, parent=None, rot=(0, 0, 0), segments=8):
    """A rounded box whose full dimensions are `size`."""
    bpy.ops.mesh.primitive_cube_add(size=1)
    obj = bpy.context.active_object
    obj.name = name
    obj.data.transform(Matrix.Diagonal((*size, 1)))
    bevel = min(bevel, min(size) / 2 - 1e-4)
    return finish(obj, material, bevel, segments, parent, loc, rot)


def cyl(name, radius, depth, material, loc=(0, 0, 0), bevel=0.03, parent=None, rot=(0, 0, 0), verts=64):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=depth)
    obj = bpy.context.active_object
    obj.name = name
    bevel = min(bevel, depth / 2 - 1e-4, radius - 1e-4)
    return finish(obj, material, bevel, 6, parent, loc, rot)


def ball(name, radius, material, loc=(0, 0, 0), parent=None, scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=radius)
    obj = bpy.context.active_object
    obj.name = name
    obj.data.transform(Matrix.Diagonal((*scale, 1)))
    return finish(obj, material, None, 0, parent, loc)


def star(name, size, material, loc, rot=(0, 0, 0), thickness=0.08):
    """A puffy four-pointed sparkle."""
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    points = []
    for i in range(8):
        angle = math.pi / 4 * i
        r = size if i % 2 == 0 else size * 0.3
        points.append(bm.verts.new((r * math.cos(angle), r * math.sin(angle), 0)))
    face = bm.faces.new(points)
    ext = bmesh.ops.extrude_face_region(bm, geom=[face])
    for v in ext["geom"]:
        if isinstance(v, bmesh.types.BMVert):
            v.co.z += thickness
    bmesh.ops.translate(bm, vec=(0, 0, -thickness / 2), verts=bm.verts)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    bpy.context.view_layer.objects.active = obj
    return finish(obj, material, thickness * 0.45, 5, None, loc, rot)


def empty(name, loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
    obj = bpy.data.objects.new(name, None)
    scene.collection.objects.link(obj)
    if parent:
        obj.parent = parent
    obj.location = loc
    obj.rotation_euler = rot
    return obj


# ------------------------------------------------------------------- laptop
laptop = empty("laptop", (-0.55, 0.35, 0), (0, 0, math.radians(22)))
rbox("base", (3.2, 2.2, 0.17), CREAM, (0, 0, 0.085), 0.1, laptop)
rbox("deck", (2.95, 1.05, 0.02), CREAM_DARK, (0, 0.42, 0.172), 0.01, laptop)
for row in range(4):
    for col in range(12):
        tint = MINT if (row, col) in {(0, 11), (3, 0), (1, 5)} else CREAM
        rbox(f"key{row}{col}", (0.2, 0.19, 0.06), tint,
             (-1.32 + col * 0.24, 0.81 - row * 0.235, 0.19), 0.03, laptop)
rbox("space", (1.2, 0.19, 0.06), CREAM, (0, -0.15, 0.19), 0.03, laptop)
rbox("trackpad", (1.05, 0.55, 0.012), CREAM_DARK, (0, -0.66, 0.172), 0.01, laptop)

hinge = empty("hinge", (0, 1.06, 0.17), (math.radians(-14), 0, 0), laptop)
rbox("lid", (3.2, 0.13, 2.12), CREAM, (0, 0, 1.06), 0.1, hinge)
rbox("screen", (2.88, 0.02, 1.8), SCREEN, (0, -0.066, 1.08), 0.06, hinge)
# A booking calendar: a header, a row of day dots and a grid of sessions.
rbox("topbar", (2.6, 0.025, 0.14), GREEN_DARK, (0, -0.08, 1.82), 0.05, hinge)
rbox("topbar-pill", (0.55, 0.03, 0.08), MINT, (-0.92, -0.085, 1.82), 0.035, hinge)
rbox("topbar-dot", (0.08, 0.03, 0.08), PEACH, (1.12, -0.085, 1.82), 0.035, hinge)
for col in range(6):
    rbox(f"day{col}", (0.12, 0.025, 0.06), MINT_SOFT,
         (-1.1 + col * 0.44, -0.08, 1.6), 0.025, hinge)
bookings = {
    (0, 0): MINT, (0, 2): PEACH, (0, 4): MINT, (1, 1): SUN, (1, 3): MINT,
    (1, 5): PEACH, (2, 0): MINT, (2, 2): MINT, (2, 4): SUN, (3, 1): PEACH,
    (3, 3): MINT, (3, 5): MINT,
}
for row in range(4):
    for col in range(6):
        colour = bookings.get((row, col), GREEN_DARK)
        depth = 0.03 if colour is not GREEN_DARK else 0.02
        rbox(f"slot{row}{col}", (0.38, depth, 0.24), colour,
             (-1.1 + col * 0.44, -0.08, 1.38 - row * 0.3), 0.06, hinge)

# -------------------------------------------------------------------- phone
phone = empty("phone", (2.35, -0.55, 0), (0, 0, math.radians(-16)))
rbox("stand", (0.9, 0.55, 0.32), GREEN, (0, 0.42, 0.16), 0.12, phone)
tilt = empty("phone-tilt", (0, 0.05, 0.02), (math.radians(-16), 0, 0), phone)
rbox("phone-body", (1.0, 0.11, 1.95), INK, (0, 0, 0.99), 0.16, tilt, segments=10)
rbox("phone-screen", (0.86, 0.02, 1.76), SCREEN, (0, -0.056, 1.0), 0.12, tilt)
rbox("notch", (0.24, 0.03, 0.05), INK, (0, -0.068, 1.8), 0.025, tilt)
cyl("avatar", 0.11, 0.03, MINT, (-0.24, -0.07, 1.6), 0.012, tilt, (math.radians(90), 0, 0))
rbox("hello", (0.34, 0.03, 0.06), MINT_SOFT, (0.08, -0.07, 1.63), 0.03, tilt)
rbox("hello2", (0.22, 0.03, 0.045), GREEN, (0.02, -0.07, 1.55), 0.02, tilt)
for i, colour in enumerate((PEACH, MINT, CREAM)):
    z = 1.3 - i * 0.33
    rbox(f"card{i}", (0.7, 0.035, 0.26), colour, (0, -0.072, z), 0.07, tilt)
    rbox(f"card{i}-line", (0.3, 0.04, 0.04), GREEN_DARK, (-0.1, -0.08, z + 0.04), 0.02, tilt)
for i in range(3):
    cyl(f"nav{i}", 0.04, 0.03, MINT if i == 0 else GREEN, (-0.2 + i * 0.2, -0.07, 0.24), 0.01,
        tilt, (math.radians(90), 0, 0), 32)

# ------------------------------------------------------------------ dumbbell
bell = empty("dumbbell", (-1.35, -2.05, 0), (0, 0, math.radians(-28)))
spin = (0, math.radians(90), 0)
cyl("bar", 0.07, 2.0, METAL, (0, 0, 0.34), 0.02, bell, spin)
for side in (-1, 1):
    cyl(f"plate-big{side}", 0.34, 0.17, GREEN, (side * 0.5, 0, 0.34), 0.05, bell, spin)
    cyl(f"plate-small{side}", 0.27, 0.12, MINT, (side * 0.67, 0, 0.34), 0.04, bell, spin)
    cyl(f"cap{side}", 0.1, 0.12, METAL, (side * 0.82, 0, 0.34), 0.03, bell, spin)
cyl("grip", 0.085, 0.5, PEACH, (0, 0, 0.34), 0.03, bell, spin)

# --------------------------------------------------------- cloud and the dots
cloud = empty("cloud", (1.25, 1.55, 3.45), (0, 0, math.radians(-10)))
for name, r, offset in (
    ("c0", 0.55, (0, 0, 0)), ("c1", 0.42, (-0.6, 0, -0.14)), ("c2", 0.44, (0.6, 0, -0.12)),
    ("c3", 0.38, (0.28, 0.05, 0.32)), ("c4", 0.34, (-0.3, 0.05, 0.26)),
    ("c5", 0.36, (0.0, 0.2, -0.2)), ("c6", 0.3, (-0.95, 0, -0.25)), ("c7", 0.3, (0.97, 0, -0.24)),
):
    ball(name, r, CLOUD, offset, cloud, (1, 0.8, 0.85))

start = Vector((2.3, 0.0, 2.3))
end = Vector((1.55, 1.2, 2.95))
ctrl = Vector((2.6, 0.75, 3.15))
for i in range(1, 6):
    t = i / 6
    p = (1 - t) ** 2 * start + 2 * (1 - t) * t * ctrl + t**2 * end
    ball(f"dot{i}", 0.055 + 0.01 * (i % 2), MINT, tuple(p))

# ---------------------------------------------------------------- the plant
plant = empty("plant", (-3.15, 0.35, 0))
cyl("pot", 0.3, 0.48, POT, (0, 0, 0.24), 0.06, plant)
cyl("pot-rim", 0.34, 0.1, POT, (0, 0, 0.46), 0.04, plant)
cyl("soil", 0.27, 0.04, SOIL, (0, 0, 0.5), 0.01, plant)
for i, (lean, turn, length, colour) in enumerate((
    (14, 0, 0.75, GREEN), (38, 70, 0.6, MINT), (36, 160, 0.62, GREEN_DARK),
    (40, 250, 0.55, MINT), (30, 320, 0.66, GREEN),
)):
    leaf_pivot = empty(f"leaf-pivot{i}", (0, 0, 0.5), (0, math.radians(lean), math.radians(turn)), plant)
    ball(f"leaf{i}", 0.5, colour, (0, 0, length * 0.55), leaf_pivot, (0.28, 0.12, length))

# ------------------------------------------------------------------- apple
APPLE = mat("apple", "#d8452f", 0.35, coat=0.4)
APPLE_LEAF = mat("apple-leaf", "#2b5a44", 0.45)
apple = empty("apple", (0.85, -1.85, 0), (0, 0, math.radians(15)))
ball("apple-body", 0.36, APPLE, (0, 0, 0.33), apple, (1, 1, 0.9))
cyl("apple-stem", 0.025, 0.2, SOIL, (0.02, 0, 0.71), 0.008, apple, (0, math.radians(14), 0), 16)
leaf_pivot = empty("apple-leaf-pivot", (0.05, 0, 0.72), (0, math.radians(62), math.radians(30)), apple)
ball("apple-leaf", 0.5, APPLE_LEAF, (0, 0, 0.13), leaf_pivot, (0.14, 0.05, 0.28))

# ------------------------------------------------------------------ sparkles
star("spark1", 0.26, MINT if INK_STYLE else SUN, (-2.35, 0.4, 3.1), (math.radians(80), 0, math.radians(20)))
star("spark2", 0.17, MINT, (3.3, 0.9, 2.4), (math.radians(75), 0, math.radians(-30)))
star("spark3", 0.15, PEACH, (0.6, -2.6, 0.9), (math.radians(70), 0, math.radians(10)))
star("spark4", 0.12, MINT if INK_STYLE else SUN, (-0.2, 1.6, 3.9), (math.radians(80), 0, math.radians(35)))

if INK_STYLE:
    # Things floating in the air would drop stray specks of tone on the floor.
    for obj in scene.objects:
        if obj.parent == cloud or obj.name.startswith(("dot", "spark")):
            obj.visible_shadow = False

# ----------------------------------------------------------- floor and light
bpy.ops.mesh.primitive_plane_add(size=40)
floor = bpy.context.active_object
floor.name = "shadow-catcher"
if INK_STYLE:
    floor.data.materials.append(floor_mat())
    # Its dots must not shadow the floor itself.
    floor.visible_shadow = False
    no_lines = bpy.data.collections.new("no-lines")
    scene.collection.children.link(no_lines)
    scene.collection.objects.unlink(floor)
    no_lines.objects.link(floor)
else:
    floor.is_shadow_catcher = True

if INK_STYLE:
    # One hard sun and a dim even sky: the toon shader reads only the level.
    sun = bpy.data.lights.new("sun", "SUN")
    sun.energy = 5.5
    sun.angle = math.radians(1.5)
    sun_obj = bpy.data.objects.new("sun", sun)
    scene.collection.objects.link(sun_obj)
    # High, a little to the left of the camera: short shadows that fall
    # away from the viewer and stay inside the frame.
    sun_obj.rotation_euler = (math.radians(22), math.radians(-12), math.radians(37))
    world = bpy.data.worlds.new("world")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (1, 1, 1, 1)
    bg.inputs["Strength"].default_value = 0.12
else:
    sun = bpy.data.lights.new("sun", "SUN")
    sun.energy = 2.3
    sun.angle = math.radians(32)
    sun_obj = bpy.data.objects.new("sun", sun)
    scene.collection.objects.link(sun_obj)
    sun_obj.rotation_euler = (math.radians(42), math.radians(-18), math.radians(-35))

    fill = bpy.data.lights.new("fill", "AREA")
    fill.energy = 900
    fill.size = 8
    fill.use_shadow = False
    fill_obj = bpy.data.objects.new("fill", fill)
    scene.collection.objects.link(fill_obj)
    fill_obj.location = (9, -6, 5)
    fill_obj.rotation_euler = (math.radians(65), 0, math.radians(55))

    rim = bpy.data.lights.new("rim", "AREA")
    rim.energy = 700
    rim.size = 6
    rim.use_shadow = False
    rim_obj = bpy.data.objects.new("rim", rim)
    scene.collection.objects.link(rim_obj)
    rim_obj.location = (-3, 8, 6)
    rim_obj.rotation_euler = (math.radians(-55), 0, math.radians(-160))

    world = bpy.data.worlds.new("world")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = srgb("#f5f3eb")
    bg.inputs["Strength"].default_value = 0.55

# ------------------------------------------------------------------- camera
target = empty("target", (-0.05, -0.2, 1.5))
cam_data = bpy.data.cameras.new("camera")
cam_data.lens = 80 if not INK_STYLE else 75
cam = bpy.data.objects.new("camera", cam_data)
scene.collection.objects.link(cam)
cam.location = (9.5, -13.5, 7.8)
track = cam.constraints.new("TRACK_TO")
track.target = target
track.track_axis = "TRACK_NEGATIVE_Z"
track.up_axis = "UP_Y"
scene.camera = cam

# ------------------------------------------------------------------- render
if INK_STYLE:
    scene.render.engine = "BLENDER_EEVEE"
    scene.eevee.taa_render_samples = SAMPLES
    # Brush outlines: a heavy outer contour and thinner inner lines.
    scene.render.use_freestyle = True
    scene.render.line_thickness_mode = "ABSOLUTE"
    scene.render.line_thickness = 1.0
    layer = scene.view_layers[0]
    layer.use_freestyle = True
    settings = layer.freestyle_settings
    settings.crease_angle = math.radians(128)
    for lineset in list(settings.linesets):
        settings.linesets.remove(lineset)

    def ink_lines(name, thickness, low, high, **edges):
        lineset = settings.linesets.new(name)
        lineset.select_by_visibility = True
        lineset.visibility = "VISIBLE"
        lineset.select_by_edge_types = True
        for edge in ("silhouette", "border", "crease", "contour", "external_contour"):
            setattr(lineset, f"select_{edge}", edges.get(edge, False))
        lineset.select_by_collection = True
        lineset.collection = no_lines
        lineset.collection_negation = "EXCLUSIVE"
        style = lineset.linestyle
        style.color = srgb(INK_BLACK)[:3]
        style.thickness = thickness * RES[0] / 800
        style.caps = "ROUND"
        brush = style.thickness_modifiers.new("brush", "CALLIGRAPHY")
        brush.orientation = math.radians(60)
        brush.thickness_min = low * RES[0] / 800
        brush.thickness_max = high * RES[0] / 800
        brush.blend = "ADD"
        wobble = style.thickness_modifiers.new("wobble", "NOISE")
        wobble.amplitude = 0.8
        wobble.period = 26
        wobble.blend = "ADD"
        return lineset

    ink_lines("outer", 2.2, 0.0, 2.4, external_contour=True)
    ink_lines("inner", 1.1, 0.0, 1.2, silhouette=True, border=True, crease=True, contour=True)
else:
    scene.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons["cycles"].preferences
    try:
        prefs.compute_device_type = "METAL"
        prefs.get_devices()
        for device in prefs.devices:
            device.use = True
        scene.cycles.device = "GPU"
    except Exception as error:  # CPU is slower but always works.
        print("GPU unavailable, using CPU:", error)
    scene.cycles.samples = SAMPLES
    scene.cycles.use_denoising = True
    scene.view_settings.exposure = -0.3
scene.render.film_transparent = True
scene.render.resolution_x, scene.render.resolution_y = RES
scene.render.resolution_percentage = 100
scene.view_settings.view_transform = "Standard"
scene.view_settings.look = "None"
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.render.filepath = OUT
bpy.ops.render.render(write_still=True)
print("rendered", OUT)
