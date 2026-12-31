"""One open crate of bottles, in five colours, for the crates that stack up on the home page."""

from math import cos, radians, sin

import bpy
from mathutils import Vector

from kit import Nodes, box, copy, flat_label, mix, plain
from shopfront import glow, sky, sunlight

# One frame for each colour, in the order in which src/components/PartyTeaser.astro uses them: the
# plastic, the letters on it, and the bottles inside.
CRATES = (
    ("awning", "shelf", ("wine",)),
    ("leaf", "shelf", ("malt", "malt", "lemonade")),
    ("sun", "ink", ("malt", "lemonade", "lemonade")),
    ("wall-deep", "shelf", ("water",)),
    ("wall", "ink", ("water",)),
)
WIDE, DEEP, HIGH = 0.4, 0.3, 0.225
# Seen a little from above and without perspective, so that one crate fits exactly beside another.
TILT = radians(16)
PICTURE = (0.408, 0.3094)  # in metres
PIXELS = (480, 364)


def build(c, cellar):
    bottles(c, cellar)
    plastic = plain("Crate", c["awning"], 0.36, coat=0.3)
    body(plastic)
    letters = Nodes("Name")
    art = letters.picture(f"{cellar.art}/crate.png")
    letters.paint(Base_Color=c["shelf"], Roughness=0.4, Alpha=art.outputs["Alpha"])
    flat_label("Name", 0.24, 0.086, 0.156, DEEP / 2 + 0.0012, letters.material)
    for frame, (tin, name, kinds) in enumerate(CRATES, 1):
        for material, colour in ((plastic, tin), (letters.material, name)):
            paint = next(n for n in material.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
            paint.inputs["Base Color"].default_value = c[colour]
            paint.inputs["Base Color"].keyframe_insert("default_value", frame=frame)
        fill(cellar, kinds, frame)

    # The same low sun from the left as in the films, a little whiter so that the colours stay true.
    sunlight((0.52, 0.83, -0.42), (1, 0.84, 0.66), 5.2)
    sky(((0.0, (1, 0.8, 0.62, 1)), (0.3, (0.72, 0.82, 0.95, 1)), (0.7, (0.45, 0.62, 0.9, 1))), 0.95, (1, 0.9, 0.8, 1))
    glow("Light from above", (0, 0.1, 1.2), (0, 0, 0), (1, 1), (1, 0.95, 0.88), 9)
    camera()


def bottles(c, cellar):
    cellar.wine()
    cellar.beer("malt", "stout", "brown", "gold", "amber")
    cellar.beer("lemonade", "cider", "green", "red", "straw")
    # Clear glass turns black here, because there is nothing bright behind it to look through to.
    cellar.m["plastic"] = plain("Water bottle", mix(c["wall-pale"], (1, 1, 1, 1), 0.3), 0.18, coat=0.8)
    cellar.beer("water", "vodka", "plastic", "blue", "water")
    for name, bottle in cellar.made.items():
        bottle.location = (0, 40, 0)
        # Only the wine keeps its label. The others say stout or cider, which these are not.
        for part in bottle.children:
            if name != "wine" and part.name.startswith("Paper"):
                bpy.data.objects.remove(part)


def fill(cellar, kinds, frame):
    """Twenty bottles that are in the crate in this frame only."""
    for spot in range(20):
        row, column = divmod(spot, 5)
        kind = kinds[(row * 2 + column) % len(kinds)]
        place = ((column - 2) * 0.0735, (row - 1.5) * 0.068, 0.008)
        # A wine bottle is taller than the crate. A smaller one looks right and leaves room to stack.
        bottle = copy(cellar.made[kind], place, turn=(row - column) * 0.2, scale=0.77 if kind == "wine" else 1)
        for item in (bottle, *bottle.children):
            for number in range(1, len(CRATES) + 1):
                item.hide_render = number != frame
                item.keyframe_insert("hide_render", frame=number)


def body(plastic):
    """Three rims all the way round with ribs between them, so that the bottles show through."""
    box("Floor", (WIDE - 0.01, DEEP - 0.01, 0.008), (0, 0, 0.004), plastic)
    for low, high, out in ((0, 0.03, 0), (0.082, 0.16, 0.001), (HIGH - 0.032, HIGH, 0.004)):
        middle = (low + high) / 2
        for side in (-1, 1):
            box("Rim", (WIDE + out, 0.011, high - low), (0, side * (DEEP / 2 - 0.0055), middle), plastic, 0.0035)
            # A little shorter than the crate: two faces in exactly the same place turn black.
            box("Rim", (0.011, DEEP - 0.004, high - low), (side * (WIDE / 2 + out / 2 - 0.0056), 0, middle), plastic, 0.0035)
    for side in (-1, 1):
        for i in range(7):
            thick = 0.022 if i in (0, 6) else 0.011
            across = (i / 6 - 0.5) * (WIDE - 0.024)
            box("Rib", (thick, 0.01, HIGH - 0.01), (across, side * (DEEP / 2 - 0.007), HIGH / 2), plastic, 0.002)
        for i in range(5):
            along = (i / 4 - 0.5) * (DEEP - 0.024)
            box("Rib", (0.01, 0.012, HIGH - 0.01), (side * (WIDE / 2 - 0.007), along, HIGH / 2), plastic, 0.002)


def camera():
    data = bpy.data.cameras.new("Camera")
    data.type, data.ortho_scale = "ORTHO", PICTURE[0]
    eye = bpy.data.objects.new("Camera", data)
    bpy.context.collection.objects.link(eye)
    ahead, up = Vector((0, cos(TILT), -sin(TILT))), Vector((0, sin(TILT), cos(TILT)))
    # The bottom of the picture is exactly the lowest edge of the crate, which is where it stands.
    foot = Vector((0, -DEEP / 2, 0))
    eye.location = foot + up * (PICTURE[1] / 2) - ahead * 2
    eye.rotation_euler = ahead.to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = eye
