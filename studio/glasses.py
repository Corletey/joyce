"""
The second film: a polished counter in front of a breeze block wall, with the evening sun behind it.
The camera glides past five small scenes, one for each occasion in the drink finder. The counter runs
along x, the camera looks along y and the counter top is at z = 0.
"""

import random
from math import cos, pi, sin

import bmesh
import bpy
from mathutils import Euler, Matrix, Vector

from bottles import fill_shelf
from kit import (
    Nodes,
    box,
    copy,
    frond,
    haze,
    lamp,
    lathe,
    leaf,
    mix,
    new_object,
    plain,
    sheet,
    under,
)
from shopfront import dust, glow, sky, sunlight

APART = 1.6  # metres from one scene to the next
WALL = 1.55  # how far behind the counter the wall stands
SUNSET = (1, 0.66, 0.36)

# The order is the same as on the page. Each has its distance, camera height, height of the middle of
# the picture, lens and lens opening. The last two numbers are for the phone shape: a longer distance.
STOPS = {
    "quiet": {"wide": (0.56, 0.18, 0.06, 50, 6.3), "tall": (0.62, 0.18, 0.03, 50, 6.3)},
    "party": {"wide": (1.16, 0.36, 0.152, 50, 5.6), "tall": (1.2, 0.36, 0.08, 46, 5.6)},
    "sunday": {"wide": (0.9, 0.24, 0.13, 50, 5.6), "tall": (0.96, 0.26, 0.075, 48, 5.6)},
    "wedding": {"wide": (0.86, 0.23, 0.128, 50, 5.6), "tall": (0.92, 0.25, 0.08, 48, 5.6)},
    "gift": {"wide": (1.24, 0.4, 0.178, 50, 5.6), "tall": (1.26, 0.4, 0.1, 46, 5.6)},
}
MOVE = 30  # frames from one scene to the next
BACK, UP = 0.5, 0.09  # how far the camera draws back and rises on the way, in metres
FRAMES = 1 + MOVE * (len(STOPS) - 1)


def rest(i):
    """The frame on which scene i stands still in the picture."""
    return 1 + MOVE * i


def merge(name, parts, material):
    """Joins many small shapes into one mesh, so that a whole wall of blocks shares one block."""
    whole = bmesh.new()
    for part in parts:
        shape = bpy.data.meshes.new_from_object(part.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        shape.transform(part.matrix_basis)
        whole.from_mesh(shape)
        bpy.data.objects.remove(part, do_unlink=True)
    mesh = bpy.data.meshes.new(name)
    whole.to_mesh(mesh)
    whole.free()
    mesh.materials.clear()
    mesh.materials.append(material)
    joined = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(joined)
    return joined


def breeze_block(size, deep, material):
    """The block found on half the houses in Ghana: a square, a ring and four spokes."""
    edge = size * 0.07
    parts = []
    for side in (-1, 1):
        parts.append(box("Edge", (size, deep, edge), (0, 0, side * (size - edge) / 2), None, 0.003))
        parts.append(box("Edge", (edge, deep, size), (side * (size - edge) / 2, 0, 0), None, 0.003))
    radius, thick = size * 0.285, size * 0.034
    outline = [(radius - thick, -deep / 2), (radius + thick, -deep / 2), (radius + thick, deep / 2), (radius - thick, deep / 2)]
    verts, faces, around = [], [], 40
    for r, y in outline:
        verts += [(r * cos(2 * pi * k / around), y, r * sin(2 * pi * k / around)) for k in range(around)]
    for i in range(4):
        for k in range(around):
            a, b, n = i * around, ((i + 1) % 4) * around, (k + 1) % around
            faces.append((a + k, b + k, b + n, a + n))
    ring = new_object("Ring", verts, faces, None, 30)
    parts.append(ring)
    for i in range(4):
        angle = pi / 4 + i * pi / 2
        reach = size * 0.707 - edge * 0.6
        middle = (radius + reach) / 2
        spoke = box("Spoke", (reach - radius, deep, thick * 1.9), (cos(angle) * middle, 0, sin(angle) * middle), None, 0.002)
        spoke.rotation_euler = Euler((0, -angle, 0))
        parts.append(spoke)
    for part in parts:
        part.matrix_basis = Matrix.LocRotScale(part.location, part.rotation_euler, part.scale)
    return merge("Breeze block", parts, material)


def back_wall(c, cellar, shape):
    """Bays of open blocks with plain wall between them. The words on the page go over the plain wall."""
    blue = under(c["wall"], SUNSET)
    paint = Nodes("Painted blocks")
    brushed = paint.noise(7, 7, 0.7, paint.place("Object", (3.2, 1, 0.45)))
    paint.paint(Base_Color=paint.ramp(brushed, 0.3, 0.74, mix(blue, (0.45, 0.6, 0.72, 1), 0.25), blue), Roughness=0.82)
    paint.bump(paint.noise(240, 3, 0.7), 0.0008)
    size, columns, rows, low = 0.2, 4, 9, -0.75
    block = breeze_block(size, 0.05, paint.material)
    block.location = (0, 60, 0)
    wide = size * columns
    # On a computer the bottle stands right of the middle, so the open blocks do too.
    shift = 0.3 if shape == "wide" else 0.0
    for i in range(-1, len(STOPS) + 1):
        centre = i * APART + shift
        for column in range(columns):
            for row in range(rows):
                copy(block, (centre + (column - (columns - 1) / 2) * size, WALL, low + (row + 0.5) * size))
        plain_width = APART - wide
        middle = centre + APART / 2
        box("Plain wall", (plain_width, 0.12, 3.4), (middle, WALL, 0.55), paint.material, 0.004)
        white = plain("Shelf", c["shelf"], 0.4, coat=0.2) if i == -1 else bpy.data.materials["Shelf"]
        for z, kinds in ((0.02, ["fizz", "wine", "whisky"]), (0.5, ["gin", "wine blue", "whisky tall"])):
            box("Shelf", (plain_width - 0.06, 0.2, 0.03), (middle, WALL - 0.16, z - 0.015), white, 0.004)
            fill_shelf(cellar, kinds, middle - plain_width / 2 + 0.06, middle + plain_width / 2 - 0.06, WALL - 0.16, z, gap=0.02, rows=1, seed=i + 7 + int(z * 10))
        box("Wall above", (wide, 0.12, 1.2), (centre, WALL, low + rows * size + 0.6), paint.material)


def counter(c):
    """
    Pale polished terrazzo. It has to be pale: the sun comes from behind, so the counter is where the
    pattern of the blocks and the coloured shadows of the drinks can be seen.
    """
    top = Nodes("Terrazzo")
    chips = top.add("ShaderNodeTexVoronoi", {"Scale": 150, "Vector": top.place("Object")})
    chip = top.add("ShaderNodeSeparateColor", {"Color": chips.outputs["Color"]}).outputs[1]
    stone = top.ramp(chip, 0.45, 1.0, (0.62, 0.62, 0.6, 1), (0.3, 0.33, 0.34, 1))
    smear = top.ramp(top.noise(5, 7, 0.7), 0.35, 0.8, (0.05, 0.05, 0.05, 1), (0.16, 0.16, 0.16, 1))
    top.paint(Base_Color=stone, Roughness=smear, Coat_Weight=1.0, Coat_Roughness=0.02)
    box("Counter", (12, 1.0, 0.06), (3.2, 0.24, -0.03), top.material, 0.008)
    box("Front", (12, 0.9, 1.0), (3.2, 0.26, -0.57), plain("Counter front", under(c["wall-deep"], SUNSET, 0.2), 0.6))


def stand(cellar, kind, place, turn=0.0, lean=(0.0, 0.0)):
    twin = copy(cellar.made[kind], place, turn)
    twin.rotation_euler = Euler((lean[0], lean[1], turn))
    return twin


def quiet_evening(c, cellar, x):
    """One good whisky over ice, with the bottle close by."""
    glass = cellar.tumbler()
    glass.location, glass.rotation_euler = (x, 0, 0), Euler((0, 0, 0.35))
    stand(cellar, "whisky", (x + 0.125, 0.2, 0), -0.3)
    stand(cellar, "whisky tall", (x - 0.42, 0.42, 0), 0.25)


def party(c, cellar, x):
    """A steel basin full of ice and cold drinks, as at every party in Kumasi."""
    steel = Nodes("Basin")
    spangle = steel.add("ShaderNodeTexVoronoi", {"Scale": 55, "Vector": steel.place("Object")})
    patch = steel.add("ShaderNodeSeparateColor", {"Color": spangle.outputs["Color"]}).outputs[0]
    steel.paint(Base_Color=(0.72, 0.75, 0.77, 1), Metallic=1.0, Roughness=steel.ramp(patch, 0, 1, (0.2, 0.2, 0.2, 1), (0.42, 0.42, 0.42, 1)))
    outside = [(0.1, 0), (0.106, 0.003), (0.118, 0.04), (0.1215, 0.046), (0.1215, 0.052), (0.1235, 0.058), (0.136, 0.108), (0.1395, 0.114), (0.1395, 0.12), (0.1415, 0.126), (0.149, 0.15), (0.156, 0.154), (0.158, 0.1585), (0.1555, 0.163), (0.1515, 0.1625)]
    inside = [(0.146, 0.155), (0.133, 0.11), (0.116, 0.045), (0.1, 0.012), (0, 0.01)]
    basin = lathe("Basin", [*outside, *inside], steel.material, 120, sharp=28)
    basin.location = (x, 0.04, 0)
    cubes = [cellar.ice(0.034, seed) for seed in (5, 6, 7)]
    rng = random.Random(8)
    for i in range(110):
        away, angle = 0.113 * rng.random() ** 0.5, rng.random() * 2 * pi
        height = 0.118 + 0.07 * rng.random() * (1.25 - away / 0.113)
        cube = copy(cubes[i % 3], (x + away * cos(angle), 0.04 + away * sin(angle), height), scale=rng.uniform(0.8, 1.15))
        cube.rotation_euler = Euler(tuple(rng.uniform(0, 3) for _ in range(3)))
    for cube in cubes:
        cube.location = (0, 60, 0)
    drinks = [("beer", -0.07, -0.02, 0.1, (0.1, -0.24), -0.2), ("cider", 0.02, 0.06, 0.12, (-0.05, 0.03), 0.1), ("can red", -0.005, -0.075, 0.125, (0.3, -0.06), 0.4), ("fizz", 0.085, 0.03, 0.085, (0.04, 0.27), -0.3), ("can yellow", 0.075, -0.07, 0.115, (0.34, 0.2), 1.2), ("beer", -0.035, 0.09, 0.115, (-0.16, -0.1), 0.6)]
    for kind, dx, dy, z, lean, turn in drinks:
        bottle = stand(cellar, kind, (x + dx, 0.04 + dy, z), turn, lean)
        if kind in cellar.outlines:
            drops = cellar.droplets(cellar.outlines[kind], 420, seed=int(z * 1000))
            drops.parent = bottle
    # Loose ice and a puddle on the counter.
    for dx, dy, turn in ((-0.2, -0.05, 0.3), (0.19, -0.1, 1.1), (-0.165, -0.115, 2.0)):
        cube = copy(cubes[0], (x + dx, dy, 0.0155), turn, 0.95)
        cube.rotation_euler = Euler((0.05, 0.02, turn))


def sunday_lunch(c, cellar, x):
    """Red wine, poured."""
    glass = cellar.wine_glass()
    glass.location = (x - 0.045, -0.02, 0)
    stand(cellar, "wine", (x + 0.085, 0.09, 0), -0.18)
    second = copy(cellar.made["wine glass"], (x + 0.2, 0.3, 0))
    second.rotation_euler.z = 1


def wedding(c, cellar, x):
    """Two glasses that have just been filled."""
    flute = cellar.flute()
    flute.location = (x - 0.055, -0.02, 0)
    copy(flute, (x + 0.022, 0.045, 0), 1.3)
    stand(cellar, "fizz", (x + 0.125, 0.13, 0), -0.2)


def gift(c, cellar, x):
    """The box is ready to give away."""
    parcel = cellar.gift()
    parcel.location, parcel.rotation_euler = (x, 0.03, 0.166), Euler((0, 0, 0.42))
    stand(cellar, "whisky", (x + 0.155, 0.12, 0), -0.34)
    stand(cellar, "wine blue", (x - 0.4, 0.45, 0), 0.1)


def outdoors(c):
    """What is seen through the blocks: the sun itself and the leaves of a palm."""
    green = leaf("Palm outside", mix(c["leaf"], (0.02, 0.03, 0.01, 1), 0.5))
    leaves = [frond(f"Outside {i}", 2.0, green, seed=20 + i) for i in range(3)]
    rng = random.Random(12)
    for i in range(16):
        twin = copy(leaves[i % 3], (rng.uniform(-2, 8.5), WALL + rng.uniform(1.4, 2.4), rng.uniform(0.6, 1.9)), scale=rng.uniform(0.7, 1.1))
        twin.rotation_euler = (rng.uniform(-0.3, 0.3), rng.uniform(-0.2, 1.0), rng.uniform(0, 2 * pi))
        twin.visible_shadow = i % 4 == 0  # a few shadows on the counter are enough
    for item in leaves:
        item.location = (0, 60, 0)
    evening = lamp("Evening", (1, 0.5, 0.19, 1), 2.9)
    backdrop = sheet("Glow", 1, 1, lambda u, v: (-10 + 26 * u, WALL + 6, -3 + 7 * v), evening)
    backdrop.visible_shadow = False  # it stands between the sun and the shop


def path(shape):
    """
    The camera stops at each scene. On the way to the next one it draws back, so that both scenes are in
    the picture for a moment and the counter does not rush past in a blur.
    """
    steps = []
    # On a computer the scene stands right of the middle. The words go on the left.
    side = 0.17 if shape == "wide" else 0.0
    for i, looks in enumerate(STOPS.values()):
        away, height, middle, lens, stop = looks[shape]
        x = i * APART - side * 36 / lens * away
        here = (rest(i), (x, -away, height), (x, 0, middle), (i * APART, -0.01, middle), lens, stop)
        if steps:
            half_way = [between(a, b) for a, b in zip(steps[-1], here)]
            place = half_way[1]
            half_way[1] = (place[0], place[1] - BACK, place[2] + UP)
            steps.append(tuple(half_way))
        steps.append(here)
    return steps


def between(a, b):
    """The middle of two numbers or of two points."""
    return tuple(between(m, n) for m, n in zip(a, b)) if isinstance(a, tuple) else (a + b) / 2


def build(c, cellar, shape):
    cellar.everything()
    for item in cellar.made.values():
        item.location = (0, 60, 0)
    counter(c)
    back_wall(c, cellar, shape)
    for i, scene in enumerate((quiet_evening, party, sunday_lunch, wedding, gift)):
        scene(c, cellar, i * APART)
    outdoors(c)
    sunlight((-0.3, -0.9, -0.36), SUNSET, 25, spread=0.7)
    # A photographer's reflector: it throws a little of the warm light back on the labels.
    glow("Reflector", (3.2, -1.9, 1.0), (62, 0, 0), (10, 0.9), (1, 0.74, 0.48), 60)
    evening = ((0.0, (1, 0.5, 0.24, 1)), (0.12, (1, 0.62, 0.36, 1)), (0.3, (0.5, 0.66, 0.86, 1)), (0.6, (0.16, 0.36, 0.78, 1)))
    sky(evening, 0.85, (1, 0.7, 0.5, 1))
    box("Air", (13, 2.6, 2.6), (3.2, 0.2, 0.72), haze("Haze", 0.055, forward=0.4))
    dust(1500, (-0.8, -0.5, -0.02), (7.2, 1.2, 0.7), sizes=(0.0004, 0.0013), frames=(1, FRAMES))
    return path(shape)


__all__ = ["build", "rest", "STOPS", "Vector", "sin"]
