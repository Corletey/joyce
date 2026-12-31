"""Small modelling and material tools shared by every scene. Sizes are in metres."""

import re
from math import cos, pi, radians, sin

import bpy
from mathutils import Euler, Vector, noise

# ---- Colours come from the website's own tokens, so the pictures and the pages always match.


def read_tokens(path):
    """Finds every `--name: #rrggbb` in tokens.css and returns it as the linear colour Blender needs."""
    with open(path, encoding="utf8") as file:
        found = re.findall(r"--([\w-]+):\s*(#[0-9a-fA-F]{6})", file.read())
    return {name: linear(value) for name, value in found}


def linear(value):
    channels = [int(value[i : i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels) + (1,)


def mix(a, b, amount):
    return tuple(x + (y - x) * amount for x, y in zip(a, b))


def under(colour, light, brightest=0.8):
    """
    The paint that looks like `colour` once `light` has tinted it. Orange light on pale blue paint
    looks like cream, so a wall that must stay blue at sunset needs a much stronger blue.
    """
    paint = [c / max(shine, 0.01) for c, shine in zip(colour, light)]
    return tuple(p * brightest / max(paint) for p in paint) + (1,)


# ---- Shapes


def new_object(name, verts, faces, material=None, sharp=35, uvs=None):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([tuple(v) for v in verts], [], faces)
    mesh.validate()
    if uvs:
        layer = mesh.uv_layers.new(name="UVMap")
        for loop in mesh.loops:
            layer.data[loop.index].uv = uvs[loop.vertex_index]
    if sharp is not None:
        mesh.shade_smooth()
        mesh.set_sharp_from_angle(angle=radians(sharp))
    if material:
        mesh.materials.append(material)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def copy(obj, location, turn=0.0, scale=1.0):
    """Another copy that shares the same mesh, so a full shelf costs almost no memory."""
    twin = obj.copy()
    twin.location = location
    twin.rotation_euler = Euler((0, 0, turn))
    twin.scale = (scale,) * 3
    bpy.context.collection.objects.link(twin)
    for child in obj.children:
        part = child.copy()
        part.parent = twin
        bpy.context.collection.objects.link(part)
    return twin


def hide(obj):
    """Keeps the original off the picture. Only its copies are shown."""
    for item in (obj, *obj.children):
        item.hide_render = True
        item.hide_viewport = True


def show(obj):
    for item in (obj, *obj.children):
        item.hide_render = False
        item.hide_viewport = False
    return obj


def box(name, size, location, material=None, bevel=0.0, turn=0.0):
    """A box with soft edges. Real edges are never perfectly sharp, and the soft ones catch the sun."""
    x, y, z = (s / 2 for s in size)
    verts = [(a * x, b * y, c * z) for a in (-1, 1) for b in (-1, 1) for c in (-1, 1)]
    faces = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    obj = new_object(name, verts, faces, material, sharp=None)
    obj.location = location
    obj.rotation_euler.z = turn
    if bevel:
        soft = obj.modifiers.new("Soft edges", "BEVEL")
        soft.width = bevel
        soft.segments = 3
        soft.harden_normals = True
        obj.data.shade_smooth()
    return obj


def lathe(name, profile, material=None, segments=72, sharp=40, ripple=None, square=None):
    """
    Turns an outline of (radius, height) points around the upright axis, like clay on a wheel.
    ripple(angle, index) changes the radius, for ribs and crimps. square(index) gives rounded-square
    bottles: 2 is a circle, larger is squarer.
    """
    verts, faces, uvs = [], [], []
    length = max(z for _, z in profile) - min(z for _, z in profile) or 1
    low = min(z for _, z in profile)
    for i, (r, z) in enumerate(profile):
        for j in range(segments):
            angle = 2 * pi * j / segments
            radius = r + (ripple(angle, i) if ripple else 0)
            n = square(i) if square else 2
            if n != 2 and r > 0:
                radius /= (abs(cos(angle)) ** n + abs(sin(angle)) ** n) ** (1 / n)
            verts.append((radius * cos(angle), radius * sin(angle), z))
            uvs.append((j / segments, (z - low) / length))
    for i in range(len(profile) - 1):
        for j in range(segments):
            k = (j + 1) % segments
            a, b = i * segments, (i + 1) * segments
            faces.append((a + j, a + k, b + k, b + j))
    first, last = profile[0], profile[-1]
    if first[0] > 1e-5:
        faces.append(tuple(reversed(range(segments))))
    if last[0] > 1e-5:
        start = (len(profile) - 1) * segments
        faces.append(tuple(range(start, start + segments)))
    return new_object(name, verts, faces, material, sharp, uvs)


def curve_points(points, steps=8):
    """Rounds the corners of an outline (Catmull-Rom), so bottles have shoulders and not angles."""
    result = []
    padded = [points[0], *points, points[-1]]
    for i in range(1, len(padded) - 2):
        p0, p1, p2, p3 = padded[i - 1 : i + 3]
        for s in range(steps):
            t = s / steps
            result.append(
                tuple(
                    0.5
                    * (
                        2 * b
                        + (c - a) * t
                        + (2 * a - 5 * b + 4 * c - d) * t * t
                        + (3 * b - a - 3 * c + d) * t**3
                    )
                    for a, b, c, d in zip(p0, p1, p2, p3)
                )
            )
    return [*result, points[-1]]


def sheet(name, columns, rows, place, material=None, sharp=60, keep=None):
    """A flat grid bent into shape by place(u, v), where u and v run from 0 to 1."""
    verts, uvs, faces = [], [], []
    for r in range(rows + 1):
        for c in range(columns + 1):
            u, v = c / columns, r / rows
            verts.append(place(u, v))
            uvs.append((u, v))
    for r in range(rows):
        for c in range(columns):
            if keep and not keep((c + 0.5) / columns, (r + 0.5) / rows):
                continue
            a = r * (columns + 1) + c
            faces.append((a, a + 1, a + columns + 2, a + columns + 1))
    return new_object(name, verts, faces, material, sharp, uvs)


def label(name, radius, low, high, wrap, material, segments=40, facing=-pi / 2):
    """A paper label that follows the curve of a bottle. wrap is how much of the way round it goes."""

    def place(u, v):
        angle = facing + (u - 0.5) * 2 * pi * wrap
        return (radius * cos(angle), radius * sin(angle), low + (high - low) * v)

    return sheet(name, segments, 1, place, material)


def flat_label(name, width, low, high, depth, material):
    return sheet(name, 1, 1, lambda u, v: ((u - 0.5) * width, -depth, low + (high - low) * v), material)


def frond(name, length, material, leaflets=46, droop=0.55, seed=0):
    """One palm leaf: a bent stem with folded blades on both sides."""
    verts, faces = [], []

    def stem(t):
        return Vector((length * t, 0, length * (0.42 * t - droop * t * t)))

    for i in range(leaflets):
        t = 0.12 + 0.88 * i / leaflets
        root = stem(t)
        along = (stem(min(1, t + 0.01)) - root).normalized()
        size = length * 0.42 * (sin(pi * min(1, t * 0.92 + 0.1)) ** 0.7)
        for side in (-1, 1):
            wobble = noise.noise(Vector((i * 0.7, side, seed))) * 0.25
            out = (along * (0.75 + wobble) + Vector((0, side, -0.18 - 0.2 * t))).normalized()
            tip = root + out * size
            middle = root + out * size * 0.45
            width = along * length * 0.011
            fold = Vector((0, 0, length * 0.006))
            base = len(verts)
            verts += [root, middle - width, middle + fold, middle + width, tip]
            faces += [
                (base, base + 1, base + 2),
                (base, base + 2, base + 3),
                (base + 1, base + 4, base + 2),
                (base + 2, base + 4, base + 3),
            ]
    ring = len(verts)
    steps = 24
    for i in range(steps + 1):
        centre = stem(i / steps)
        thick = length * 0.009 * (1.15 - i / steps)
        verts += [centre + Vector((0, thick, 0)), centre + Vector((0, 0, thick)), centre + Vector((0, -thick, 0))]
    for i in range(steps):
        a = ring + i * 3
        faces += [(a, a + 3, a + 4, a + 1), (a + 1, a + 4, a + 5, a + 2)]
    return new_object(name, verts, faces, material, sharp=20)


# ---- Materials


class Nodes:
    """Shorthand for joining up a material."""

    def __init__(self, name):
        self.material = bpy.data.materials.new(name)
        self.material.use_nodes = True
        self.tree = self.material.node_tree
        self.output = next(n for n in self.tree.nodes if n.type == "OUTPUT_MATERIAL")
        self.surface = next(n for n in self.tree.nodes if n.type == "BSDF_PRINCIPLED")

    def add(self, kind, inputs=None, **settings):
        node = self.tree.nodes.new(kind)
        for key, value in settings.items():
            setattr(node, key, value)
        for key, value in (inputs or {}).items():
            self.set(node.inputs[key], value)
        return node

    def set(self, socket, value):
        if isinstance(value, bpy.types.NodeSocket):
            self.tree.links.new(value, socket)
        else:
            socket.default_value = value

    def paint(self, **inputs):
        for key, value in inputs.items():
            self.set(self.surface.inputs[key.replace("_", " ")], value)
        return self

    def place(self, space="Object", scale=(1, 1, 1)):
        coordinates = self.add("ShaderNodeTexCoord")
        return self.add(
            "ShaderNodeMapping", {"Vector": coordinates.outputs[space], "Scale": scale}
        ).outputs["Vector"]

    def noise(self, scale, detail=6, roughness=0.6, where=None):
        node = self.add("ShaderNodeTexNoise", {"Scale": scale, "Detail": detail, "Roughness": roughness})
        self.set(node.inputs["Vector"], where or self.place())
        return node.outputs["Fac"] if "Fac" in node.outputs else node.outputs[0]

    def ramp(self, value, low, high, start=(0, 0, 0, 1), end=(1, 1, 1, 1)):
        node = self.add("ShaderNodeValToRGB", {"Fac": value})
        node.color_ramp.elements[0].position, node.color_ramp.elements[0].color = low, start
        node.color_ramp.elements[1].position, node.color_ramp.elements[1].color = high, end
        return node.outputs["Color"]

    def blend(self, amount, a, b, kind="MIX"):
        node = self.add("ShaderNodeMix", data_type="RGBA", blend_type=kind)
        self.set(node.inputs[0], amount)
        self.set(node.inputs[6], a)
        self.set(node.inputs[7], b)
        return node.outputs[2]

    def bump(self, height, distance, strength=1.0):
        node = self.add("ShaderNodeBump", {"Height": height, "Distance": distance, "Strength": strength})
        self.set(self.surface.inputs["Normal"], node.outputs["Normal"])
        return self

    def picture(self, path, space="UV"):
        node = self.add("ShaderNodeTexImage", image=bpy.data.images.load(path, check_existing=True))
        node.extension = "CLIP"
        coordinates = self.add("ShaderNodeTexCoord")
        self.set(node.inputs["Vector"], coordinates.outputs[space])
        return node


def plain(name, colour, roughness=0.5, metal=0.0, coat=0.0, grain=0.0):
    nodes = Nodes(name).paint(Base_Color=colour, Roughness=roughness, Metallic=metal, Coat_Weight=coat)
    if grain:
        nodes.bump(nodes.noise(220), grain)
    return nodes.material


def glass(name, tint, roughness=0.0, shadow=0.75, ior=1.5):
    """
    Clear or coloured glass. Shadow rays pass through and take the colour with them, so the low sun
    throws amber and ruby light on the counter behind each bottle.
    """
    nodes = Nodes(name).paint(
        Base_Color=tint, Roughness=roughness, IOR=ior, Transmission_Weight=1.0, Specular_IOR_Level=0.5
    )
    path = nodes.add("ShaderNodeLightPath")
    clear = nodes.add("ShaderNodeBsdfTransparent", {"Color": mix((0, 0, 0, 1), tint, shadow)[:3] + (1,)})
    joined = nodes.add("ShaderNodeMixShader")
    nodes.set(joined.inputs[0], path.outputs["Is Shadow Ray"])
    nodes.set(joined.inputs[1], nodes.surface.outputs[0])
    nodes.set(joined.inputs[2], clear.outputs[0])
    nodes.set(nodes.output.inputs["Surface"], joined.outputs[0])
    return nodes.material


def cloth(name, colour, glow, trim=None):
    """Awning canvas. Part of the sunlight comes through it, so the shaded side glows."""
    nodes = Nodes(name)
    dirt = nodes.ramp(nodes.noise(3.2), 0.3, 0.75, mix(colour, (0.25, 0.1, 0.05, 1), 0.35), colour)
    if trim:
        coordinates = nodes.add("ShaderNodeTexCoord")
        height = nodes.add("ShaderNodeSeparateXYZ", {"Vector": coordinates.outputs["UV"]}).outputs["Y"]
        edge = nodes.add("ShaderNodeMath", {0: height, 1: 0.86}, operation="GREATER_THAN").outputs[0]
        dirt = nodes.blend(edge, dirt, trim)
    nodes.paint(Base_Color=dirt, Roughness=0.85, Sheen_Weight=0.2)
    weave = nodes.add("ShaderNodeTexWave", {"Scale": 180, "Distortion": 0.4}).outputs[0]
    nodes.bump(weave, 0.0006)
    through = nodes.add("ShaderNodeBsdfTranslucent", {"Color": glow})
    joined = nodes.add("ShaderNodeMixShader", {0: 0.38})
    nodes.set(joined.inputs[1], nodes.surface.outputs[0])
    nodes.set(joined.inputs[2], through.outputs[0])
    nodes.set(nodes.output.inputs["Surface"], joined.outputs[0])
    return nodes.material


def leaf(name, colour):
    nodes = Nodes(name).paint(Base_Color=colour, Roughness=0.4)
    through = nodes.add("ShaderNodeBsdfTranslucent", {"Color": mix(colour, (0.7, 0.8, 0.05, 1), 0.5)})
    joined = nodes.add("ShaderNodeMixShader", {0: 0.35})
    nodes.set(joined.inputs[1], nodes.surface.outputs[0])
    nodes.set(joined.inputs[2], through.outputs[0])
    nodes.set(nodes.output.inputs["Surface"], joined.outputs[0])
    return nodes.material


def haze(name, density, colour=(1, 0.93, 0.84, 1), forward=0.55):
    """Harmattan dust hanging in the air. It is what makes the sunbeams visible."""
    nodes = Nodes(name)
    nodes.tree.nodes.remove(nodes.surface)
    volume = nodes.add(
        "ShaderNodeVolumeScatter", {"Color": colour, "Density": density, "Anisotropy": forward}
    )
    nodes.set(nodes.output.inputs["Volume"], volume.outputs[0])
    return nodes.material


def lamp(name, colour, strength):
    nodes = Nodes(name)
    shine = nodes.add("ShaderNodeEmission", {"Color": colour, "Strength": strength})
    nodes.set(nodes.output.inputs["Surface"], shine.outputs[0])
    return nodes.material
