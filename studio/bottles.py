"""
Everything that stands on a shelf or a counter: bottles, cans, glasses, ice and the gift box.
The labels are our own. No real brand is copied, because these pictures advertise the shop only.
"""

import random
from math import cos, pi, sin

import bpy
from mathutils import Vector, noise

from kit import (
    Nodes,
    box,
    copy,
    curve_points,
    flat_label,
    glass,
    label,
    lathe,
    mix,
    new_object,
    plain,
    sheet,
)

BLACK = (0.012, 0.011, 0.012, 1)
STEEL = (0.75, 0.74, 0.72, 1)


class Cellar:
    """Makes each kind of bottle once. Shelves are then filled with copies."""

    def __init__(self, colours, art, detail=1.0):
        self.c = colours
        self.art = art
        self.segments = int(72 * detail)
        self.made = {}
        self.outlines = {}  # needed to put cold drops on a bottle
        gold = (0.86, 0.55, 0.2, 1)
        self.m = {
            "dark": glass("Dark green glass", (0.03, 0.09, 0.035, 1), shadow=0.5),
            "clear": glass("Clear glass", (0.97, 0.985, 0.98, 1), shadow=0.95),
            "green": glass("Green glass", (0.12, 0.42, 0.13, 1)),
            "brown": glass("Brown glass", (0.3, 0.1, 0.02, 1)),
            "ruby": glass("Red wine", (0.32, 0.008, 0.02, 1), ior=1.34),
            "amber": glass("Whisky", (0.86, 0.3, 0.035, 1), ior=1.35),
            "pour": glass("Poured whisky", (0.97, 0.56, 0.16, 1), ior=1.35),
            "straw": glass("Sparkling wine", (0.97, 0.78, 0.34, 1), ior=1.34),
            "water": glass("Gin", (0.99, 0.995, 1, 1), ior=1.34, shadow=0.95),
            "ice": glass("Ice", (0.97, 0.985, 1, 1), roughness=0.05, ior=1.31, shadow=0.9),
            "gold": plain("Gold foil", gold, 0.24, 1.0),
            "steel": plain("Steel", STEEL, 0.26, 1.0),
            "black": plain("Black cap", BLACK, 0.32, coat=0.5),
            "red": plain("Red cap", colours["awning"], 0.3, coat=0.6),
            "yellow": plain("Yellow cap", colours["sun"], 0.35, coat=0.5),
            "lime": plain("Lime cap", (0.42, 0.8, 0.02, 1), 0.4, coat=0.3),
            "blue": plain("Blue cap", colours["wall-deep"], 0.35, coat=0.5),
        }
        self.papers = {}

    # ---- Paper

    def paper(self, name):
        if name not in self.papers:
            nodes = Nodes(f"Label {name}")
            art = nodes.picture(f"{self.art}/{name}.png")
            nodes.paint(Base_Color=art.outputs["Color"], Roughness=0.62, Alpha=art.outputs["Alpha"])
            nodes.bump(nodes.noise(900), 0.00006)
            self.papers[name] = nodes.material
        return self.papers[name]

    # ---- Parts

    def join(self, name, body, *parts):
        for part in parts:
            part.parent = body
        body.name = name
        self.made[name] = body
        return body

    def screw_cap(self, radius, low, high, material, ribs=90):
        """A turned metal cap with a knurled ring near the top, like a real screw cap."""
        t = 0.0004
        outline = [
            (radius, low),
            (radius + t, low + 0.0008),
            (radius + t, high - 0.018),
            (radius - t, high - 0.0172),
            (radius - t, high - 0.0164),
            (radius + t, high - 0.0156),
            (radius + t, high - 0.003),
            (radius + t, high - 0.0016),
            (radius - 0.0012, high),
            (0, high),
        ]
        ribbed = {5, 6}
        return lathe(
            "Screw cap",
            outline,
            material,
            max(self.segments, ribs * 2),
            ripple=lambda a, i: (0.00028 if int(a / (2 * pi) * ribs * 2 + 0.5) % 2 else -0.0001) if i in ribbed else 0,
        )

    def crown(self, z, material):
        """A crown cap: 21 crimps, as on every beer bottle in the world."""
        outline = [(0.0158, z - 0.0052), (0.0152, z - 0.0032), (0.0142, z - 0.0005), (0.0128, z + 0.0009), (0, z + 0.0012)]
        weight = [1, 0.8, 0.35, 0, 0]
        return lathe("Crown cap", outline, material, 168, ripple=lambda a, i: 0.0008 * weight[i] * cos(21 * a))

    def fill(self, outline, level, material, inset=0.93, square=None):
        """The drink inside: the same shape a little smaller, cut off flat at the fill line."""
        inside = [(r * inset, max(z, 0.005)) for r, z in outline if z < level]
        inside += [(inside[-1][0], level), (0, level)]
        kept = [i for i, (_, z) in enumerate(outline) if z < level]
        shape = (lambda i: square(kept[min(i, len(kept) - 1)])) if square else None
        return lathe("Drink", inside, material, self.segments, square=shape)

    # ---- Bottles

    def wine(self, name="wine", art="wine", cap="red"):
        outline = curve_points(
            [(0.030, 0), (0.0365, 0.003), (0.0372, 0.012), (0.0372, 0.1), (0.0372, 0.183), (0.0352, 0.198), (0.0265, 0.214), (0.0178, 0.228), (0.0147, 0.242), (0.0143, 0.256), (0.0143, 0.296)],
            5,
        )
        body = lathe(name, outline, self.m["dark"], self.segments)
        return self.join(
            name,
            body,
            self.fill(outline, 0.236, self.m["ruby"]),
            self.screw_cap(0.0151, 0.238, 0.302, self.m[cap]),
            label("Paper", 0.03745, 0.045, 0.142, 0.43, self.paper(art)),
        )

    def fizz(self, name="fizz", art="fizz"):
        outline = curve_points(
            [(0.036, 0), (0.0425, 0.004), (0.0435, 0.016), (0.0435, 0.085), (0.0434, 0.145), (0.0405, 0.176), (0.0325, 0.206), (0.0222, 0.236), (0.0166, 0.262), (0.0152, 0.284)],
            5,
        )
        body = lathe(name, outline, self.m["green"], self.segments)
        foil = curve_points(
            [(0.0255, 0.226), (0.0212, 0.244), (0.0178, 0.262), (0.0166, 0.28), (0.0172, 0.288), (0.0168, 0.294), (0.0186, 0.302), (0.0182, 0.311), (0.0135, 0.318), (0, 0.32)],
            5,
        )

        def crumple(angle, i):
            return 0.0007 * noise.noise(Vector((cos(angle) * 5, sin(angle) * 5, i * 0.45)))

        return self.join(
            name,
            body,
            self.fill(outline, 0.225, self.m["straw"]),
            lathe("Foil", foil, self.m["gold"], self.segments * 2, ripple=crumple, sharp=20),
            label("Paper", 0.0438, 0.05, 0.128, 0.4, self.paper(art)),
        )

    def whisky(self, name="whisky", art="whisky", cap="black", width=0.039, height=0.166, tall=1.0):
        points = [(width - 0.005, 0), (width - 0.0005, 0.004), (width, 0.013), (width, 0.09), (width, height * tall), (width - 0.0025, height * tall + 0.013), (0.0275, height * tall + 0.026), (0.0172, height * tall + 0.035), (0.0152, height * tall + 0.046), (0.0152, height * tall + 0.075)]
        outline = curve_points(points, 5)
        body_end = 5 * 5

        def square(i):
            return 5.5 if i < body_end else max(2, 5.5 - (i - body_end) * 0.28)

        top = points[-1][1]
        body = lathe(name, outline, self.m["clear"], self.segments * 2, square=square)
        return self.join(
            name,
            body,
            self.fill(outline, height * tall + 0.03, self.m["amber"], 0.92, square),
            self.screw_cap(0.0168, top - 0.026, top + 0.013, self.m[cap], ribs=60),
            flat_label("Paper", width * 1.62, 0.03, 0.03 + width * 2.5, width + 0.0006, self.paper(art)),
        )

    def gin(self, name="gin", art="gin", cap="yellow", drink="water"):
        outline = curve_points(
            [(0.034, 0), (0.0398, 0.004), (0.0405, 0.014), (0.0405, 0.1), (0.0405, 0.18), (0.0385, 0.202), (0.0295, 0.221), (0.0185, 0.232), (0.0152, 0.243), (0.015, 0.262)],
            5,
        )
        body = lathe(name, outline, self.m["clear"], self.segments)
        return self.join(
            name,
            body,
            self.fill(outline, 0.218, self.m[drink]),
            self.screw_cap(0.0165, 0.244, 0.282, self.m[cap]),
            label("Paper", 0.0408, 0.048, 0.148, 0.42, self.paper(art)),
        )

    def bitters(self, name="bitters", art="bitters"):
        outline = curve_points(
            [(0.028, 0), (0.0325, 0.003), (0.0332, 0.012), (0.0332, 0.07), (0.0332, 0.13), (0.031, 0.146), (0.0225, 0.16), (0.0152, 0.17), (0.0138, 0.182), (0.0138, 0.198)],
            5,
        )
        body = lathe(name, outline, self.m["brown"], self.segments)
        return self.join(
            name,
            body,
            self.fill(outline, 0.158, self.m["amber"]),
            self.screw_cap(0.0152, 0.182, 0.212, self.m["lime"], ribs=48),
            label("Paper", 0.0334, 0.03, 0.112, 0.46, self.paper(art)),
        )

    def beer(self, name="beer", art="stout", tint="brown", cap="gold", drink="amber"):
        outline = curve_points(
            [(0.026, 0), (0.03, 0.003), (0.0306, 0.01), (0.0306, 0.07), (0.0306, 0.126), (0.0288, 0.146), (0.0208, 0.171), (0.0148, 0.193), (0.0132, 0.216), (0.0138, 0.222), (0.0138, 0.228)],
            5,
        )
        self.outlines[name] = outline
        body = lathe(name, outline, self.m[tint], self.segments)
        return self.join(
            name,
            body,
            self.fill(outline, 0.186, self.m[drink]),
            self.crown(0.2305, self.m[cap]),
            label("Paper", 0.0308, 0.032, 0.102, 0.48, self.paper(art)),
        )

    def can(self, name, paint):
        outline = [(0.0235, 0.002), (0.025, 0), (0.0272, 0.003), (0.0328, 0.0115), (0.033, 0.014), (0.033, 0.106), (0.0326, 0.109), (0.0272, 0.1185), (0.0268, 0.1215), (0.0262, 0.122), (0.0252, 0.1212), (0.0246, 0.1165), (0, 0.1168)]
        painted = plain(f"Can {name}", paint, 0.28, 0.75, coat=0.4)
        tab = box("Tab", (0.012, 0.021, 0.0012), (0, -0.004, 0.1186), self.m["steel"], 0.0005)
        lid = lathe("Lid", [(0.0246, 0.1172), (0, 0.1172)], self.m["steel"], self.segments)
        art = "stout" if "yellow" in name or "blue" in name else "cider"
        paper = label("Paper", 0.0331, 0.026, 0.092, 0.46, self.paper(art))
        return self.join(name, lathe(name, outline, painted, self.segments), lid, tab, paper)

    # ---- Glasses

    def tumbler(self, name="tumbler"):
        """A heavy cut glass: twelve flat sides below, a smooth rim above, whisky and ice inside."""
        outside = [(0.0335, 0), (0.0352, 0.0015), (0.0375, 0.01), (0.0405, 0.05), (0.0412, 0.058), (0.0418, 0.088), (0.0412, 0.0892)]
        inside = [(0.0402, 0.0885), (0.0392, 0.058), (0.0372, 0.02), (0.034, 0.0155), (0, 0.0145)]

        def cut(angle, i):
            if not 1 < i < 4:
                return 0
            slice_ = 2 * pi / 12
            return outside[i][0] * (cos(slice_ / 2) / cos((angle % slice_) - slice_ / 2) - 1)

        body = lathe(name, [*outside, *inside], self.m["clear"], 144, sharp=14, ripple=cut)
        drink = lathe("Drink", [(0.0336, 0.0157), (0.0369, 0.0202), (0.0384, 0.046), (0, 0.046)], self.m["pour"], 96)
        cubes = [self.ice(0.0255, seed) for seed in range(3)]
        for cube, place, turn in zip(cubes, [(-0.012, -0.006, 0.036), (0.014, 0.008, 0.04), (0.001, -0.002, 0.061)], [(0.4, 0.2, 0.5), (0.9, -0.3, 1.7), (0.3, 0.7, 2.6)]):
            cube.location, cube.rotation_euler = place, turn
        return self.join(name, body, drink, *cubes)

    def ice(self, size, seed):
        """Ice is never a perfect cube, so its surface is pushed in and out."""
        n, verts, faces, index = 7, [], [], {}

        def corner(p):
            key = tuple(round(v, 5) for v in p)
            if key not in index:
                v = Vector(p)
                round_ = v.normalized() * 0.62
                v = v.lerp(round_, 0.28)
                v *= 1 + 0.12 * noise.noise(v * 3 + Vector((seed * 9, 0, 0)))
                index[key] = len(verts)
                verts.append(v * size)
            return index[key]

        for axis in range(3):
            for side in (-0.5, 0.5):
                for a in range(n):
                    for b in range(n):
                        square = []
                        for da, db in ((0, 0), (1, 0), (1, 1), (0, 1)):
                            p = [0, 0, 0]
                            p[axis] = side
                            p[(axis + 1) % 3] = (a + da) / n - 0.5
                            p[(axis + 2) % 3] = (b + db) / n - 0.5
                            square.append(corner(p))
                        faces.append(tuple(square) if side > 0 else tuple(reversed(square)))
        return new_object("Ice", verts, faces, self.m["ice"], sharp=50)

    def wine_glass(self, name="wine glass", drink="ruby"):
        outside = curve_points([(0.0345, 0), (0.0345, 0.0012), (0.02, 0.0028), (0.006, 0.006), (0.0037, 0.016), (0.0035, 0.05), (0.004, 0.083), (0.0085, 0.092), (0.026, 0.104), (0.0395, 0.125), (0.0425, 0.148), (0.04, 0.178), (0.035, 0.212)], 5)
        inside = curve_points([(0.0341, 0.2125), (0.039, 0.178), (0.0414, 0.148), (0.0384, 0.1262), (0.0255, 0.1062), (0.008, 0.0952), (0, 0.0945)], 5)
        body = lathe(name, [*outside, *inside], self.m["clear"], self.segments, sharp=60)
        level = [(0, 0.0952), (0.0078, 0.0958), (0.0252, 0.1068), (0.038, 0.1268), (0.0407, 0.142), (0, 0.142)]
        return self.join(name, body, lathe("Drink", level, self.m[drink], self.segments))

    def flute(self, name="flute", bubbles=90):
        outside = curve_points([(0.0315, 0), (0.0315, 0.0012), (0.018, 0.0026), (0.0055, 0.0055), (0.0036, 0.016), (0.0034, 0.05), (0.004, 0.08), (0.0105, 0.096), (0.0205, 0.124), (0.0258, 0.16), (0.0262, 0.195), (0.0242, 0.232)], 5)
        inside = curve_points([(0.0234, 0.2325), (0.0252, 0.195), (0.0247, 0.16), (0.0194, 0.1248), (0.0095, 0.0985), (0, 0.093)], 5)
        body = lathe(name, [*outside, *inside], self.m["clear"], self.segments, sharp=60)
        level = [(0, 0.0938), (0.0092, 0.099), (0.019, 0.1252), (0.0242, 0.16), (0.0246, 0.196), (0, 0.196)]
        drink = lathe("Drink", level, self.m["straw"], self.segments)
        return self.join(name, body, drink, self.bubbles(bubbles))

    def bubbles(self, count):
        """Strings of bubbles that grow as they rise."""
        air = glass("Bubble", (1, 1, 1, 1), ior=0.75, shadow=1)
        verts, faces = [], []
        rng = random.Random(4)
        for i in range(count):
            string = i % 9
            t = rng.random()
            angle, away = string * 2.4, 0.003 + 0.0016 * string
            spread = 0.35 + 0.65 * t
            centre = Vector((away * cos(angle) * spread * 1.6, away * sin(angle) * spread * 1.6, 0.1 + 0.094 * t))
            size = 0.0004 + 0.0008 * t
            start = len(verts)
            rings, around = 5, 8
            for r in range(rings + 1):
                for s in range(around):
                    a, b = pi * r / rings, 2 * pi * s / around
                    verts.append(centre + Vector((sin(a) * cos(b), sin(a) * sin(b), cos(a))) * size)
            for r in range(rings):
                for s in range(around):
                    k = (s + 1) % around
                    faces.append((start + r * around + s, start + r * around + k, start + (r + 1) * around + k, start + (r + 1) * around + s))
        return new_object("Bubbles", verts, faces, air)

    def droplets(self, outline, count, seed=1):
        """Cold drops on a bottle: small domes pressed against the glass, a few of them running."""
        drop = glass("Water drop", (1, 1, 1, 1), ior=1.33, shadow=1)
        rng = random.Random(seed)
        verts, faces = [], []
        for _ in range(count):
            i = rng.randrange(len(outline) - 1)
            (r0, z0), (r1, z1) = outline[i], outline[i + 1]
            t = rng.random()
            r, z = r0 + (r1 - r0) * t, z0 + (z1 - z0) * t
            angle = rng.random() * 2 * pi
            size = 0.0004 + 0.0017 * rng.random() ** 3
            long = 1 + (1.6 * rng.random() if size > 0.0012 else 0)
            out = Vector((cos(angle), sin(angle), 0))
            side = Vector((-sin(angle), cos(angle), 0))
            up = Vector((0, 0, 1))
            centre = out * r + up * z
            start = len(verts)
            rings, around = 3, 9
            verts.append(centre + out * size * 0.62)
            for ring in range(1, rings + 1):
                a = pi / 2 * ring / rings
                for s in range(around):
                    b = 2 * pi * s / around
                    verts.append(centre + out * size * 0.62 * cos(a) + (side * cos(b) + up * sin(b) * long) * size * sin(a))
            for s in range(around):
                k = (s + 1) % around
                faces.append((start, start + 1 + s, start + 1 + k))
                for ring in range(rings - 1):
                    a, b = start + 1 + ring * around, start + 1 + (ring + 1) * around
                    faces.append((a + s, b + s, b + k, a + k))
        return new_object("Drops", verts, faces, drop, sharp=None)

    # ---- The gift

    def gift(self, name="gift"):
        """A bottle box with a ribbon and a bow."""
        card = plain("Gift card", self.c["awning"], 0.5, grain=0.0001)
        ribbon = plain("Ribbon", self.c["sun"], 0.3, coat=0.4)
        w, h = 0.092, 0.33
        body = box(name, (w, w, h), (0, 0, 0), card, bevel=0.0016)
        parts = [
            box("Ribbon", (w + 0.0012, 0.017, h + 0.0012), (0, 0, 0), ribbon, 0.0004),
            box("Ribbon", (0.017, w + 0.0012, h + 0.0012), (0, 0, 0), ribbon, 0.0004),
        ]
        for turn in range(6):
            angle = turn * pi / 3 + 0.3
            size = 0.036 if turn % 2 else 0.044

            def loop(u, v, angle=angle, size=size):
                a = pi * 2 * u
                along = size * (0.52 - 0.52 * cos(a))
                rise = size * 0.62 * sin(a) + size * 0.3 * (0.5 - 0.5 * cos(a))
                across = (v - 0.5) * 0.016 * (0.45 + 0.55 * sin(a / 2))
                return (along * cos(angle) - across * sin(angle), along * sin(angle) + across * cos(angle), h / 2 + 0.002 + max(rise, -0.0015))

            parts.append(sheet("Bow", 28, 2, loop, ribbon))
        return self.join(name, body, *parts)

    def everything(self):
        self.wine()
        self.wine("wine blue", "wine-blue", "blue")
        self.fizz()
        self.whisky()
        self.whisky("whisky tall", "whisky-red", "red", width=0.036, height=0.2)
        self.gin()
        self.gin("vodka", "vodka", "red")
        self.bitters()
        self.beer()
        self.beer("cider", "cider", "green", "red", "straw")
        self.can("can red", self.c["awning"])
        self.can("can yellow", self.c["sun"])
        self.can("can blue", self.c["wall-deep"])
        self.can("can green", self.c["leaf"])
        return self.made


def fill_shelf(cellar, kinds, start, end, depth, z, gap=0.012, rows=2, seed=0):
    """Stands bottles side by side along a shelf, a little uneven, as people really leave them."""
    rng = random.Random(seed)
    for row in range(rows):
        x, i = start, seed
        while True:
            kind = kinds[i % len(kinds)]
            repeat = rng.choice([2, 3, 3, 4])
            width = max(abs(v.co.x) for v in cellar.made[kind].data.vertices) * 2
            for _ in range(repeat):
                if x + width > end:
                    break
                where = (x + width / 2, depth + row * 0.095 + rng.uniform(-0.004, 0.004), z)
                copy(cellar.made[kind], where, turn=rng.uniform(-0.12, 0.12))
                x += width + gap + rng.uniform(0, 0.006)
            else:
                i += 1
                continue
            break


def cartons(colours, start, end, depth, z, seed=0):
    """Small boxes of biscuits and soap: blocks of colour between the bottles."""
    rng = random.Random(seed)
    names = ["awning", "sun", "wall-deep", "leaf", "shelf"]
    x = start
    while x < end - 0.09:
        width, height = rng.choice([(0.15, 0.06), (0.11, 0.045), (0.17, 0.05)])
        tint = colours[rng.choice(names)]
        band = mix(tint, colours["shelf"], 0.75)
        for level in range(rng.choice([1, 2, 3])):
            card = plain("Carton", tint, 0.42, coat=0.35)
            stripe = plain("Carton stripe", band, 0.42, coat=0.35)
            centre = (x + width / 2, depth, z + height * (level + 0.5))
            box("Carton", (width, 0.12, height), centre, card, 0.0015, turn=rng.uniform(-0.03, 0.03))
            box("Stripe", (width * 0.5, 0.122, height * 0.42), centre, stripe, 0.0005)
        x += width + 0.02


__all__ = ["Cellar", "fill_shelf", "cartons", "bpy"]
