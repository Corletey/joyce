"""
The first film: Joyce's Choice at golden hour, copied from photographs of the real shop. A blue wall,
an awning with a scalloped edge, a roller shutter, a pebble step and white shelves on a dark shiny
floor. x runs along the street, y runs into the shop and z is up. The wall stands at y = 0.
"""

import random
from math import cos, pi, radians, sin, sqrt

import bpy
from mathutils import Vector, noise

from bottles import cartons, fill_shelf
from kit import (
    Nodes,
    box,
    cloth,
    copy,
    frond,
    haze,
    lamp,
    leaf,
    mix,
    new_object,
    plain,
    sheet,
    under,
)

DOOR = (0.25, 2.95, 0.12, 2.5)  # left, right, floor and top of the opening
LATERITE = (0.34, 0.11, 0.045, 1)  # the red earth of Kumasi, which splashes every wall when it rains
SHUTTER_OPEN = 2.36
SUNSET = (1, 0.7, 0.42)
BAND = 0.66
ROLL = 2.66  # the slats disappear into the roll above this height


def rough(x, z, seed=0):
    """How far the plaster stands out at one point: a slow wave, trowel marks and grit."""
    p = Vector((x, z, seed))
    return (
        0.008 * noise.fractal(p * 0.9, 1.0, 2.0, 4)
        + 0.0032 * noise.noise(Vector((x * 2.2, z * 13, seed)))
        + 0.0013 * noise.noise(p * 42)
    )


def facade(c, grit):
    left, right, _, top = DOOR
    wide, high = 12.0, 3.35

    paint = Nodes("Blue wall")
    where = paint.place("Object")
    blue = under(c["wall"], SUNSET)
    # Brush marks run up and down, and old paint fades in small patches.
    brushed = paint.noise(7, 7, 0.7, paint.place("Object", (3.2, 1, 0.45)))
    worn = paint.ramp(brushed, 0.3, 0.74, mix(blue, (0.45, 0.6, 0.72, 1), 0.2), blue)
    height = paint.add("ShaderNodeSeparateXYZ", {"Vector": paint.add("ShaderNodeTexCoord").outputs["Object"]}).outputs["Z"]
    # A darker band at the bottom, painted by hand along a string. It hides the red splashes of rain.
    hand = paint.add("ShaderNodeMath", {0: paint.noise(5, 3, 0.5, where), 1: 0.02}, operation="MULTIPLY").outputs[0]
    line = paint.add("ShaderNodeMath", {0: height, 1: hand}, operation="ADD").outputs[0]
    band = paint.add("ShaderNodeMath", {0: line, 1: BAND}, operation="LESS_THAN").outputs[0]
    deep = under(c["wall-deep"], SUNSET, 0.26)
    two_tone = paint.blend(band, worn, paint.ramp(brushed, 0.3, 0.74, mix(deep, (0.2, 0.26, 0.3, 1), 0.25), deep))
    wave = paint.add("ShaderNodeMath", {0: paint.noise(9, 10, 0.8, where), 1: 0.42}, operation="MULTIPLY").outputs[0]
    splash = paint.add("ShaderNodeMath", {0: height, 1: wave}, operation="SUBTRACT").outputs[0]
    earth = paint.ramp(splash, -0.3, 0.12, (0.62, 0.62, 0.62, 1), (0, 0, 0, 1))
    paint.paint(Base_Color=paint.blend(earth, two_tone, mix(LATERITE, (0.1, 0.05, 0.03, 1), 0.35)), Roughness=0.86)
    paint.bump(paint.noise(260, 3, 0.7, where), grit, 0.7)

    def place(u, v):
        x, z = -5.6 + wide * u, high * v
        return (x, -rough(x, z), z)

    def solid(u, v):
        x, z = -5.6 + wide * u, high * v
        return not (left < x < right and z < top)

    sheet("Wall", 480, 134, place, paint.material, keep=solid)
    jamb = plain("Door edge", mix(under(c["wall"], SUNSET), (0.7, 0.8, 0.85, 1), 0.35), 0.8, grain=0.0006)
    for x in (left - 0.09, right + 0.09):
        box("Jamb", (0.2, 0.24, top + 0.1), (x, 0.115, top / 2), jamb, 0.008)
    box("Lintel", (right - left + 0.36, 0.24, 0.2), ((left + right) / 2, 0.115, top + 0.095), jamb, 0.008)
    coping = plain("Coping", (0.62, 0.64, 0.62, 1), 0.9, grain=0.002)
    box("Coping", (wide, 0.34, 0.09), (0.4, 0.06, high + 0.03), coping, 0.012)


def pavement(c):
    """A pebble-dash pavement with a smooth step at the door, as outside the real shop."""
    stones = Nodes("Pebble dash")
    cells = stones.add("ShaderNodeTexVoronoi", {"Scale": 62, "Vector": stones.place("Object")})
    tint = stones.add("ShaderNodeSeparateColor", {"Color": cells.outputs["Color"]}).outputs[0]
    pebble = stones.ramp(tint, 0.05, 0.95, (0.17, 0.12, 0.09, 1), (0.6, 0.52, 0.42, 1))
    stones.paint(Base_Color=pebble, Roughness=0.62)
    dome = stones.ramp(cells.outputs["Distance"], 0.0, 0.62, (1, 1, 1, 1), (0, 0, 0, 1))
    stones.bump(dome, 0.006)

    def ground(u, v):
        x, y = -5.6 + 12 * u, -7.5 + 7.52 * v
        return (x, y, 0.012 * noise.fractal(Vector((x * 0.7, y * 0.7, 3)), 1.0, 2.0, 3))

    sheet("Pavement", 160, 100, ground, stones.material)
    step = Nodes("Polished step")
    chips = step.add("ShaderNodeTexVoronoi", {"Scale": 95, "Vector": step.place("Object")})
    chip = step.add("ShaderNodeSeparateColor", {"Color": chips.outputs["Color"]}).outputs[1]
    step.paint(Base_Color=step.ramp(chip, 0.3, 1.0, (0.13, 0.145, 0.15, 1), (0.42, 0.4, 0.36, 1)), Roughness=0.14, Coat_Weight=0.5)
    box("Step", (3.3, 0.74, 0.12), (1.6, -0.13, 0.06), step.material, 0.01)


def shutter(c, art):
    """Thirty-odd curved steel slats in one piece. It slides up behind the wall."""
    left, right, floor, _ = DOOR
    pitch, deep, rows = 0.0765, 0.0155, 34
    outline = []
    for i in range(rows):
        z = i * pitch
        outline += [(0.0, z), (-deep * 0.55, z + 0.006), (-deep, z + 0.024), (-deep, z + 0.046), (-deep * 0.6, z + 0.066), (0.0, z + 0.0725)]
    tall = rows * pitch
    wide = right - left - 0.04
    columns = 64
    verts, uvs, faces = [], [], []
    for y, z in outline:
        for j in range(columns + 1):
            u = j / columns
            x = (u - 0.5) * wide
            # Years of hands and handcarts: shallow dents that bend the reflections.
            dent = 0.0055 * noise.fractal(Vector((x * 1.7, z * 1.7, 9)), 1.0, 2.0, 2)
            verts.append((x, y + dent, z))
            uvs.append((u, z / 2.4))
    for i in range(len(outline) - 1):
        for j in range(columns):
            a = i * (columns + 1) + j
            faces.append((a, a + 1, a + columns + 2, a + columns + 1))

    steel = Nodes("Shutter")
    where = steel.place("Object")
    base = steel.ramp(steel.noise(2.4, 8, 0.7, where), 0.32, 0.72, (0.5, 0.53, 0.53, 1), (0.8, 0.83, 0.83, 1))
    name = steel.picture(f"{art}/shutter.png")
    # Old paint is thin where the slats rub, so a little steel shows through the letters.
    rubbed = steel.ramp(steel.noise(16, 6, 0.75, steel.place("Object", (1, 1, 4))), 0.3, 0.42, (0.3, 0.3, 0.3, 1), (1, 1, 1, 1))
    cover = steel.add("ShaderNodeMath", {0: name.outputs["Alpha"], 1: rubbed}, operation="MULTIPLY").outputs[0]
    painted = steel.blend(cover, base, name.outputs["Color"])
    streak = steel.ramp(steel.noise(5, 6, 0.6, steel.place("Object", (6, 1, 0.5))), 0.56, 0.86, (0, 0, 0, 1), (0.5, 0.5, 0.5, 1))
    steel.paint(Base_Color=steel.blend(streak, painted, mix(LATERITE, (0.2, 0.14, 0.1, 1), 0.4)), Roughness=0.42, Coat_Weight=0.18, Coat_Roughness=0.3)
    steel.bump(steel.noise(120, 3, 0.6, where), 0.0004)
    # The part that has rolled up is left out, or it would stick out above the roof.
    height = steel.add("ShaderNodeSeparateXYZ", {"Vector": steel.add("ShaderNodeNewGeometry").outputs["Position"]}).outputs["Z"]
    rolled = steel.add("ShaderNodeMath", {0: height, 1: ROLL}, operation="LESS_THAN").outputs[0]
    steel.paint(Alpha=rolled)

    door = new_object("Shutter", verts, faces, steel.material, 50, uvs)
    door.location = ((left + right) / 2, 0.12, floor + 0.075)
    rail = plain("Bottom rail", (0.16, 0.17, 0.18, 1), 0.38, 0.85)
    bar = box("Rail", (wide, 0.034, 0.085), (0, -0.004, -0.036), rail, 0.004)
    parts = [bar]
    for x in (-0.62, 0.62):
        parts.append(box("Handle", (0.13, 0.03, 0.018), (x, -0.036, -0.03), rail, 0.006))
        parts += [box("Handle foot", (0.016, 0.03, 0.03), (x + s * 0.052, -0.024, -0.03), rail, 0.003) for s in (-1, 1)]
    for part in parts:
        part.parent = door
    track = plain("Track", (0.24, 0.25, 0.26, 1), 0.35, 0.8)
    for x in (left + 0.018, right - 0.018):
        box("Track", (0.036, 0.07, 2.4), (x, 0.115, floor + 1.2), track, 0.003)
    return door, tall


def awning(c):
    """Canvas on a steel frame. It sags between the ribs and ends in a scalloped edge."""
    x0, x1, back, front, out = -0.02, 3.22, 2.9, 2.47, 1.12
    canvas = cloth("Awning canvas", c["awning"], mix(c["awning"], c["sun"], 0.35))
    trim = cloth("Scallops", c["awning"], mix(c["awning"], c["sun"], 0.45), trim=c["shelf"])

    def top(u, v):
        ripple = abs(sin(pi * u * 4)) ** 0.8
        sag = 0.05 * sin(pi * v) * ripple + 0.007 * noise.noise(Vector((u * 14, v * 5, 1)))
        return (x0 + (x1 - x0) * u, -out * v, back + (front - back) * v - sag)

    sheet("Awning", 160, 28, top, canvas)
    scallops = 19

    def edge(u, v):
        t = (u * scallops) % 1 * 2 - 1
        drop = 0.115 + 0.075 * sqrt(max(0, 1 - t * t))
        flutter = 0.012 * v * noise.noise(Vector((u * 9, v, 4))) + 0.006 * v * sin(u * scallops * 2 * pi)
        return (x0 + (x1 - x0) * u, -out - 0.006 + flutter - 0.03 * v, front - 0.004 - drop * v)

    sheet("Scalloped edge", scallops * 14, 10, edge, trim)

    def side(x):
        def place(u, v):
            t = (u * 7) % 1 * 2 - 1
            y = -out * u
            line = back + (front - back) * u
            drop = 0.06 + 0.13 * u + 0.05 * sqrt(max(0, 1 - t * t))
            return (x + 0.01 * v * noise.noise(Vector((u * 6, v, x))), y, line - drop * v)

        return place

    for x in (x0, x1):
        sheet("Side", 98, 8, side(x), trim)
    pipe = plain("Frame", (0.7, 0.72, 0.72, 1), 0.4, 0.6)
    for x in (x0 + 0.03, (x0 + x1) / 2, x1 - 0.03):
        tube("Rib", [(x, 0, back - 0.03), (x, -out + 0.02, front - 0.03)], 0.011, pipe)
        tube("Strut", [(x, 0, 2.62), (x, -out + 0.05, front - 0.045)], 0.009, pipe)
    tube("Front bar", [(x0, -out + 0.02, front - 0.03), (x1, -out + 0.02, front - 0.03)], 0.012, pipe)


def tube(name, points, radius, material, around=14):
    verts, faces = [], []
    for i, p in enumerate(points):
        p = Vector(p)
        along = (Vector(points[min(i + 1, len(points) - 1)]) - Vector(points[max(i - 1, 0)])).normalized()
        side = along.cross(Vector((0.3, 0.2, 0.93))).normalized()
        up = side.cross(along)
        verts += [p + (side * cos(a) + up * sin(a)) * radius for a in (2 * pi * k / around for k in range(around))]
    for i in range(len(points) - 1):
        for k in range(around):
            n = (k + 1) % around
            a, b = i * around, (i + 1) * around
            faces.append((a + k, a + n, b + n, b + k))
    return new_object(name, verts, faces, material)


def shelf_unit(c, x, y, wide, levels, deep=0.36, high=2.05, back=True):
    """The shop's own shelves: thick white boards on square brackets, painted by hand."""
    white = bpy.data.materials.get("White gloss") or gloss_paint(c)
    parts = []
    if back:
        parts.append(box("Upright", (wide, 0.03, high), (x, y + deep, high / 2 + 0.12), white, 0.004))
    for side in (-1, 1):
        parts.append(box("Side", (0.04, deep, high), (x + side * (wide / 2 - 0.02), y + deep / 2, high / 2 + 0.12), white, 0.005))
    for z in levels:
        parts.append(box("Board", (wide + 0.05, deep + 0.05, 0.042), (x, y + deep / 2 - 0.02, z - 0.021), white, 0.007))
        for side in (-1, 1):
            parts.append(box("Bracket", (0.05, 0.16, 0.055), (x + side * (wide / 2 - 0.02), y + 0.03, z - 0.068), white, 0.01))
    return parts


def gloss_paint(c):
    nodes = Nodes("White gloss")
    tint = nodes.ramp(nodes.noise(3, 6, 0.6), 0.35, 0.75, mix(c["shelf"], (0.62, 0.6, 0.55, 1), 0.3), c["shelf"])
    nodes.paint(Base_Color=tint, Roughness=0.36, Coat_Weight=0.25, Coat_Roughness=0.18)
    nodes.bump(nodes.noise(7, 5, 0.6, nodes.place("Object", (1, 1, 9))), 0.0016, 0.6)
    return nodes.material


def interior(c, cellar):
    wall = plain("Inside wall", mix(c["wall"], (0.85, 0.88, 0.9, 1), 0.5), 0.85, grain=0.0008)
    ceiling = plain("Ceiling", (0.8, 0.82, 0.82, 1), 0.9)
    box("Back wall", (7.4, 0.1, 3.2), (1.6, 5.5, 1.6), wall)
    for x in (-2.0, 5.2):
        box("Side wall", (0.1, 5.4, 3.2), (x, 2.85, 1.6), wall)
    box("Ceiling", (7.4, 5.5, 0.08), (1.6, 2.85, 3.14), ceiling)
    front = plain("Inside of the front wall", (0.5, 0.56, 0.6, 1), 0.9)
    box("Front inside left", (2.3, 0.05, 3.1), (-0.96, 0.25, 1.65), front)
    box("Front inside right", (2.2, 0.05, 3.1), (4.1, 0.25, 1.65), front)
    box("Front inside top", (2.76, 0.05, 0.62), (1.6, 0.25, 2.84), front)

    floor = Nodes("Dark tiles")
    where = floor.place("Object")
    tiles = floor.add("ShaderNodeTexBrick", {"Vector": where, "Scale": 1.0, "Color1": (0.075, 0.085, 0.095, 1), "Color2": (0.1, 0.11, 0.12, 1), "Mortar": (0.02, 0.022, 0.025, 1), "Mortar Size": 0.004, "Brick Width": 1.2, "Row Height": 0.24})
    smear = floor.ramp(floor.noise(1.8, 8, 0.7, where), 0.3, 0.8, (0.07, 0.07, 0.07, 1), (0.2, 0.2, 0.2, 1))
    floor.paint(Base_Color=tiles.outputs["Color"], Roughness=smear, Coat_Weight=0.6, Coat_Roughness=0.05)
    box("Floor", (7.2, 5.4, 0.04), (1.6, 2.9, 0.1), floor.material)

    whisky, wine, fizz = ["whisky", "whisky tall"], ["wine", "wine blue"], ["fizz"]
    clear, small = ["gin", "vodka"], ["bitters", "cider", "beer"]

    # The tower that faces the door, with the same things on it as in the photograph.
    levels = (0.46, 0.9, 1.34, 1.78)
    shelf_unit(c, 1.75, 2.2, 1.24, levels)
    for z, kinds, seed in ((0.46, None, 3), (0.9, [*whisky, "gin", "bitters"], 1), (1.34, ["fizz", "wine", "vodka", "wine blue"], 2), (1.78, ["wine blue", "fizz", "whisky tall"], 0)):
        if kinds:
            fill_shelf(cellar, kinds, 1.2, 2.3, 2.3, z, seed=seed)
        else:
            cartons(c, 1.2, 2.3, 2.34, z, seed)
    # A second unit further back and to the right, turned to the same side.
    shelf_unit(c, 3.45, 3.3, 1.7, levels)
    for z, kinds, seed in ((0.46, small, 4), (0.9, [*clear, "bitters", "whisky"], 5), (1.34, ["fizz", "gin", "cider", "wine"], 6), (1.78, wine, 7)):
        fill_shelf(cellar, kinds, 2.66, 4.24, 3.42, z, seed=seed, rows=1)
    # Pigeonholes on the back wall.
    shelf_unit(c, 0.4, 5.0, 3.6, (0.5, 0.95, 1.4, 1.85, 2.3), deep=0.34, high=2.4)
    for i, z in enumerate((0.5, 0.95, 1.4, 1.85)):
        fill_shelf(cellar, (wine, whisky, small, clear)[i], -1.3, 2.1, 5.12, z, gap=0.03, rows=1, seed=i + 11)

    # The drinks fridge: a cool light in a warm room.
    dark = plain("Fridge", (0.02, 0.022, 0.025, 1), 0.3, coat=0.5)
    box("Fridge back", (0.72, 0.08, 1.95), (-0.35, 3.5, 1.1), dark, 0.01)
    for x in (-0.7, 0.0):
        box("Fridge side", (0.05, 0.6, 1.95), (x, 3.2, 1.1), dark, 0.01)
    box("Fridge top", (0.75, 0.62, 0.34), (-0.35, 3.2, 2.2), dark, 0.012)
    box("Fridge sign", (0.62, 0.01, 0.24), (-0.35, 2.885, 2.2), lamp("Fridge sign", mix(c["wall"], (1, 1, 1, 1), 0.4), 2.2))
    box("Fridge light", (0.62, 0.02, 1.7), (-0.35, 3.44, 1.12), lamp("Fridge light", (0.5, 0.78, 1, 1), 0.7))
    for i, z in enumerate((0.3, 0.62, 0.94, 1.26, 1.58)):
        box("Fridge shelf", (0.64, 0.42, 0.012), (-0.35, 3.2, z), plain("Wire", (0.7, 0.72, 0.74, 1), 0.4, 0.8))
        fill_shelf(cellar, (["can red", "can yellow"], ["cider", "beer"], ["can blue", "can green"], ["beer", "cider"], ["can yellow", "can red"])[i], -0.65, -0.04, 3.05, z + 0.006, gap=0.008, seed=i)


def counter(c, cellar):
    """A small polished table just inside the door. The film ends here, close to the bottles."""
    top = Nodes("Polished counter")
    chips = top.add("ShaderNodeTexVoronoi", {"Scale": 170, "Vector": top.place("Object")})
    chip = top.add("ShaderNodeSeparateColor", {"Color": chips.outputs["Color"]}).outputs[1]
    top.paint(Base_Color=top.ramp(chip, 0.62, 1.0, (0.012, 0.024, 0.032, 1), (0.2, 0.2, 0.18, 1)), Roughness=0.035, Coat_Weight=1.0, Coat_Roughness=0.02)
    height = 0.98
    box("Counter", (1.16, 0.5, 0.05), (2.46, 0.98, height - 0.025), top.material, 0.008)
    # It stands on drinks crates, three across and three high.
    for column in range(3):
        for row in range(3):
            tint = ("awning", "sun", "wall-deep", "leaf")[(column * 2 + row * 3) % 4]
            crate(c[tint], (2.46 + (column - 1) * 0.375, 1.0, 0.125 + row * 0.274))
    for kind, x, y, turn in (("wine", 2.4, 0.9, -0.42), ("whisky", 2.63, 1.05, -0.55), ("fizz", 2.22, 1.07, -0.34), ("gin", 2.8, 0.92, -0.62), ("cider", 2.95, 1.08, -0.6)):
        copy(cellar.made[kind], (x, y, height), turn)
    glass = cellar.tumbler()
    glass.location = (2.545, 0.8, height)
    return height


def crate(colour, place, size=(0.368, 0.44, 0.27)):
    """A plastic drinks crate: rims, ribs, a hand hole and a plain band where the brand would be."""
    plastic = bpy.data.materials.get(f"Crate {colour[0]:.3f}") or plain(f"Crate {colour[0]:.3f}", colour, 0.38, coat=0.25)
    dark = bpy.data.materials.get("Crate inside") or plain("Crate inside", (0.02, 0.02, 0.022, 1), 0.9)
    w, d, h = size
    x, y, z = place
    box("Crate inside", (w - 0.03, d - 0.03, h - 0.01), (x, y, z + h / 2), dark)
    for low, high, out in ((0, 0.03, 0), (h - 0.036, h - 0.002, 0.004), (0.095, 0.175, 0.001)):
        box("Crate rim", (w + out, d + out, high - low), (x, y, z + (low + high) / 2), plastic, 0.004)
    for i in range(7):
        across = (i / 6 - 0.5) * (w - 0.024)
        thick = 0.022 if i in (0, 6) else 0.011
        box("Crate rib", (thick, 0.012, h - 0.01), (x + across, y - d / 2 + 0.007, z + h / 2), plastic, 0.002)
    for side in (-1, 1):
        for i in range(6):
            along = (i / 5 - 0.5) * (d - 0.024)
            box("Crate rib", (0.012, 0.014, h - 0.01), (x + side * (w / 2 - 0.007), y + along, z + h / 2), plastic, 0.002)


def palms(c, seed=2):
    """Two palms out of the picture throw their shadows on the wall. One leaf hangs into view."""
    rng = random.Random(seed)
    green = leaf("Palm", c["leaf"])
    originals = [frond(f"Frond {i}", 1.9, green, seed=i) for i in range(3)]
    crowns = [((-6.1, -3.1, 3.55), 13, 1.0), ((4.55, -1.05, 1.62), 11, 0.74)]
    for centre, count, size in crowns:
        for i in range(count):
            twin = copy(originals[i % 3], centre, scale=size * rng.uniform(0.85, 1.1))
            twin.rotation_euler = (rng.uniform(-0.25, 0.25), rng.uniform(-0.85, 0.35), 2 * pi * i / count + rng.uniform(-0.2, 0.2))
    trunk = plain("Trunk", (0.16, 0.11, 0.075, 1), 0.9, grain=0.004)
    tube("Trunk", [(4.55, -1.05, 0), (4.5, -1.05, 0.8), (4.55, -1.05, 1.62)], 0.055, trunk)
    for item in originals:
        item.location = (0, 40, 0)


def dust(count, low, high, sizes=(0.0005, 0.0017), frames=(1, 100), seed=5, drift=0.16):
    """
    Specks of harmattan dust in the sunbeam. Each one wanders slowly, so they twinkle in and out of
    focus as the camera passes.
    """
    rng = random.Random(seed)
    speck = plain("Dust", (1, 0.9, 0.74, 1), 0.7)
    source = new_object("Speck", *ball(1.0), speck, sharp=None)
    group = bpy.data.collections.new("Dust")
    bpy.context.scene.collection.children.link(group)
    for _ in range(count):
        twin = source.copy()
        start = Vector(rng.uniform(a, b) for a, b in zip(low, high))
        twin.scale = (rng.uniform(*sizes),) * 3
        away = Vector((rng.uniform(-1, 1), rng.uniform(-0.6, 0.6), rng.uniform(-0.7, 0.5))) * drift
        group.objects.link(twin)
        for frame, part in ((frames[0], 0), (frames[1], 1)):
            twin.location = start + away * part
            twin.keyframe_insert("location", frame=frame)
    source.location = (0, 40, 0)
    straighten(group.objects)


def ball(radius, rings=6, around=9):
    verts, faces = [], []
    for r in range(rings + 1):
        a = pi * r / rings
        verts += [(radius * sin(a) * cos(2 * pi * s / around), radius * sin(a) * sin(2 * pi * s / around), radius * cos(a)) for s in range(around)]
    for r in range(rings):
        for s in range(around):
            k = (s + 1) % around
            faces.append((r * around + s, r * around + k, (r + 1) * around + k, (r + 1) * around + s))
    return verts, faces


def curves(obj):
    """All movement curves of an object, wherever this version of Blender keeps them."""
    action = obj.animation_data and obj.animation_data.action
    if not action:
        return []
    if hasattr(action, "fcurves"):
        return list(action.fcurves)
    return [c for layer in action.layers for strip in layer.strips for bag in strip.channelbags for c in bag.fcurves]


def straighten(objects):
    for item in objects:
        for curve in curves(item):
            for key in curve.keyframe_points:
                key.interpolation = "LINEAR"


def sunlight(direction, colour, strength, spread=0.6):
    data = bpy.data.lights.new("Sun", "SUN")
    data.energy, data.color, data.angle = strength, colour, radians(spread)
    sun = bpy.data.objects.new("Sun", data)
    sun.rotation_euler = Vector(direction).to_track_quat("-Z", "Y").to_euler()
    bpy.context.collection.objects.link(sun)
    return sun


def sky(steps, strength, streaks):
    """
    Evening sky: warm near the ground and blue above. Shade is lit by it, so shade is blue.
    steps are (height, colour), from the horizon up. streaks is the colour of the thin clouds.
    """
    world = bpy.data.worlds.new("Sky")
    bpy.context.scene.world = world
    world.use_nodes = True
    tree = world.node_tree
    shine = next(n for n in tree.nodes if n.type == "BACKGROUND")
    where = tree.nodes.new("ShaderNodeTexCoord")
    split = tree.nodes.new("ShaderNodeSeparateXYZ")
    ramp = tree.nodes.new("ShaderNodeValToRGB")
    tree.links.new(where.outputs["Generated"], split.inputs[0])
    tree.links.new(split.outputs["Z"], ramp.inputs["Fac"])
    marks = ramp.color_ramp.elements
    while len(marks) < len(steps):
        marks.new(0.5)
    for mark, (height, colour) in zip(marks, steps):
        mark.position, mark.color = height, colour
    stretch = tree.nodes.new("ShaderNodeMapping")
    stretch.inputs["Scale"].default_value = (1.6, 1.6, 11)
    tree.links.new(where.outputs["Generated"], stretch.inputs["Vector"])
    cloud = tree.nodes.new("ShaderNodeTexNoise")
    cloud.inputs["Scale"].default_value, cloud.inputs["Detail"].default_value = 1.7, 7
    tree.links.new(stretch.outputs["Vector"], cloud.inputs["Vector"])
    thin = tree.nodes.new("ShaderNodeValToRGB")
    thin.color_ramp.elements[0].position, thin.color_ramp.elements[1].position = 0.5, 0.82
    tree.links.new(cloud.outputs[0], thin.inputs["Fac"])
    over = tree.nodes.new("ShaderNodeMix")
    over.data_type = "RGBA"
    tree.links.new(thin.outputs["Color"], over.inputs[0])
    tree.links.new(ramp.outputs["Color"], over.inputs[6])
    over.inputs[7].default_value = streaks
    tree.links.new(over.outputs[2], shine.inputs["Color"])
    shine.inputs["Strength"].default_value = strength
    return world


def build(c, cellar, art, walk, evening=False, bare_wall=False):
    """
    walk is the first and the last frame of the walk from the street to the counter. bare_wall is for
    the picture behind the names of pages, which is seen from near: rougher plaster and a hard shadow.
    """
    cellar.everything()
    for item in cellar.made.values():
        item.location = (0, 40, 0)
    facade(c, grit=0.0024 if bare_wall else 0.0009)
    pavement(c)
    door, _ = shutter(c, art)
    awning(c)
    interior(c, cellar)
    counter(c, cellar)
    palms(c)
    if evening:
        # After sunset: a blue street, and the shop's own lamps spilling out of the door.
        dusk = ((0.0, (0.8, 0.3, 0.16, 1)), (0.12, (0.42, 0.2, 0.28, 1)), (0.3, (0.1, 0.13, 0.3, 1)), (0.6, (0.025, 0.06, 0.18, 1)))
        sky(dusk, 1.0, (0.5, 0.2, 0.2, 1))
        for x, y in ((1.7, 1.4), (2.9, 2.6), (0.2, 3.2)):
            data = bpy.data.lights.new("Bulb", "AREA")
            data.energy, data.color, data.size = 90, (1, 0.68, 0.36), 0.5
            bulb = bpy.data.objects.new("Bulb", data)
            bulb.location = (x, y, 3.0)
            bpy.context.collection.objects.link(bulb)
        box("Air", (14, 14, 5), (1.6, -1.2, 2.4), haze("Haze", 0.012))
        return door
    sunlight((0.52, 0.83, -0.225), SUNSET, 8.6, spread=0.1 if bare_wall else 0.6)
    sunset = ((0.0, (1, 0.5, 0.24, 1)), (0.1, (1, 0.64, 0.38, 1)), (0.27, (0.5, 0.66, 0.86, 1)), (0.55, (0.12, 0.33, 0.78, 1)))
    sky(sunset, 0.75, (1, 0.7, 0.5, 1))
    glow("Sky through the door", (1.6, 0.42, 1.5), (-90, 0, 0), (2.5, 2.2), (0.5, 0.72, 1), 62)
    glow("Ceiling bounce", (1.6, 2.9, 3.05), (0, 0, 0), (5.5, 4), (0.58, 0.74, 0.95), 46)
    air = haze("Haze", 0.17, forward=-0.3)
    box("Air inside", (7.0, 5.2, 2.96), (1.6, 2.86, 1.62), air)
    start, end = walk
    thin_out(air, [(start + (end - start) * part, density) for part, density in ((0.09, 0.17), (0.57, 0.1), (0.91, 0.03))])
    dust(1300, (0.6, -0.1, 0.5), (3.0, 2.4, 2.1), frames=(1, end))
    return door


def thin_out(air, steps):
    """The beam is seen best from the street. Close to the bottles the same haze would be a veil."""
    thick = next(n for n in air.node_tree.nodes if n.type == "VOLUME_SCATTER").inputs["Density"]
    for frame, density in steps:
        thick.default_value = density
        thick.keyframe_insert("default_value", frame=frame)


def glow(name, place, turn, size, colour, power):
    """A soft lamp that cannot be seen itself. It stands in for light that bounces about."""
    data = bpy.data.lights.new(name, "AREA")
    data.shape, data.size, data.size_y = "RECTANGLE", *size
    data.color, data.energy = colour, power
    item = bpy.data.objects.new(name, data)
    item.location, item.rotation_euler = place, tuple(radians(a) for a in turn)
    item.visible_camera = item.visible_glossy = item.visible_transmission = item.visible_volume_scatter = False
    bpy.context.collection.objects.link(item)
    return item
