"""
Renders the films and still pictures of the website. See studio/README.md for the commands.

  blender --background --factory-startup --python studio/render.py -- --shot opening --shape wide \
      --frames 1-72 --art <artwork folder> --out <folder>
"""

import argparse
import os
import sys
import time

import bpy
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import crates  # noqa: E402
import glasses  # noqa: E402
import shopfront  # noqa: E402
from bottles import Cellar  # noqa: E402
from kit import read_tokens  # noqa: E402

SIZES = {"wide": (1920, 1080), "tall": (1080, 1920)}
# The films play 24 frames a second, as in the cinema. See FILMS in pack.mjs.
OPENED = 33  # the frame on which the shutter is fully up and the camera stands still in the street
END = 93  # at the counter

# Where the camera stands, what it looks at, what is sharp, the lens and the opening of the lens.
# A low f-number means a thin slice in focus. Too low, and the whole picture looks out of focus.
PATHS = {
    "opening": {
        "wide": [
            (1, (-1.15, -6.3, 1.42), (0.46, 0, 1.4), (1.6, 0.1, 1.3), 34, 5.6),
            (OPENED, (-0.95, -5.75, 1.42), (0.55, 0, 1.38), (1.6, 0.6, 1.3), 34, 5.6),
            (59, (0.5, -2.75, 1.36), (1.3, 2.2, 1.27), (1.75, 2.2, 1.3), 34, 4.0),
            (77, (1.16, -0.72, 1.32), (1.9, 1.7, 1.15), (2.0, 1.5, 1.2), 38, 4.0),
            (END, (1.62, -0.16, 1.2), (2.2, 0.95, 1.07), (2.45, 0.86, 1.1), 42, 4.0),
        ],
        "tall": [
            (1, (1.4, -7.7, 1.75), (1.56, 0, 0.72), (1.6, 0.1, 1.3), 38, 5.6),
            (OPENED, (1.4, -7.1, 1.7), (1.56, 0, 0.78), (1.6, 0.6, 1.3), 38, 5.6),
            (59, (1.46, -3.2, 1.42), (1.68, 2.2, 1.18), (1.75, 2.2, 1.3), 36, 4.0),
            (77, (1.8, -0.95, 1.33), (2.14, 1.6, 1.2), (2.2, 1.4, 1.2), 38, 4.0),
            (END, (2.08, -0.36, 1.24), (2.49, 0.95, 1.1), (2.47, 0.86, 1.1), 38, 4.0),
        ],
    },
    # A stretch of plain wall with the shadow of a palm, for the background of the page.
    "wall": {
        "wide": [(1, (-3.25, -4.2, 1.86), (-3.25, 0, 1.86), (-3.25, 0, 1.86), 40, 11.0)],
        "tall": [(1, (-3.4, -4.2, 1.95), (-3.4, 0, 1.95), (-3.4, 0, 1.95), 58, 11.0)],
    },
}


def options():
    parser = argparse.ArgumentParser()
    parser.add_argument("--shot", required=True, choices=["opening", "dusk", "wall", "counter", "crate"])
    parser.add_argument("--shape", default="wide", choices=list(SIZES))
    parser.add_argument("--frames", default="1")
    parser.add_argument("--step", type=int, default=1)
    parser.add_argument("--scale", type=int, default=100)
    parser.add_argument("--samples", type=int, default=48)
    parser.add_argument("--noise", type=float, default=0.05)
    parser.add_argument("--threads", type=int, default=14)
    parser.add_argument("--engine", default="cycles", choices=["cycles", "eevee"])
    parser.add_argument("--device", default="cpu", choices=["cpu", "gpu", "gpu-rays"])
    parser.add_argument("--look", default="Khronos PBR Neutral")
    parser.add_argument("--art", required=True)
    parser.add_argument("--out", required=True)
    return parser.parse_args(sys.argv[sys.argv.index("--") + 1 :])


def camera(path, rests=()):
    """Moves the camera along a path. On the frames in rests it comes to a full stop."""
    data = bpy.data.cameras.new("Camera")
    eye = bpy.data.objects.new("Camera", data)
    aim = bpy.data.objects.new("Aim", None)
    sharp = bpy.data.objects.new("Sharp", None)
    for item in (eye, aim, sharp):
        bpy.context.collection.objects.link(item)
    follow = eye.constraints.new("TRACK_TO")
    follow.target, follow.track_axis, follow.up_axis = aim, "TRACK_NEGATIVE_Z", "UP_Y"
    data.dof.use_dof, data.dof.focus_object = True, sharp
    data.dof.aperture_blades = 7
    data.clip_start = 0.02
    steps = []
    for step in path:
        # Two marks in the same place make the movement end softly there and start softly again. Blender
        # takes marks that are 0.01 of a frame apart for one mark, and then the camera does not stop.
        steps += [(step[0] - 0.05, *step[1:]), step] if step[0] in rests else [step]
    for frame, place, target, focus, lens, stop in steps:
        eye.location, aim.location, sharp.location = place, target, focus
        data.lens, data.dof.aperture_fstop = lens, stop
        for item in (eye, aim, sharp):
            item.keyframe_insert("location", frame=frame)
        data.keyframe_insert("lens", frame=frame)
        data.dof.keyframe_insert("aperture_fstop", frame=frame)
    bpy.context.scene.camera = eye
    return eye


def roll_up(door):
    """A heavy shutter: a slow heave, a fast run, then it knocks against the stop."""
    base = Vector(door.location)
    run = [(0, 0), (0.12, 0.012), (0.28, 0.12), (0.48, 0.46), (0.68, 0.84), (0.84, 1.012), (0.92, 0.99), (1, 1)]
    for time_share, part in run:
        door.location = base + Vector((0, 0, shopfront.SHUTTER_OPEN * part))
        door.keyframe_insert("location", frame=1 + (OPENED - 1) * time_share)


def graphics_chip(rays):
    """Uses the graphics chip of an Intel computer. rays turns on its own ray tracing, which is faster
    but crashes with some drivers."""
    choice = bpy.context.preferences.addons["cycles"].preferences
    choice.compute_device_type = "ONEAPI"
    choice.use_oneapirt = rays
    choice.get_devices()
    for device in choice.devices:
        device.use = device.type == "ONEAPI"
    return "GPU"


def quality(scene, args):
    width, height = SIZES[args.shape]
    scene.render.resolution_x, scene.render.resolution_y = width, height
    scene.render.resolution_percentage = args.scale
    scene.render.use_motion_blur = True
    scene.render.motion_blur_shutter = 0.4  # part of each frame. A film camera uses half
    scene.render.use_persistent_data = True
    scene.render.threads_mode, scene.render.threads = "FIXED", args.threads
    scene.view_settings.view_transform = args.look
    if args.look == "AgX":
        scene.view_settings.look = "AgX - Medium High Contrast"
    scene.view_settings.exposure = -0.35
    scene.render.image_settings.file_format = "PNG"
    if args.engine == "eevee":
        scene.render.engine = "BLENDER_EEVEE"
        look = scene.eevee
        look.taa_render_samples = args.samples
        look.use_raytracing = True
        look.ray_tracing_options.resolution_scale = "1"
        look.volumetric_tile_size = "4"
        look.volumetric_samples = 96
        look.use_volumetric_shadows = True
        look.volumetric_end = 16
        return
    scene.render.engine = "CYCLES"
    look = scene.cycles
    look.device = "CPU" if args.device == "cpu" else graphics_chip(rays=args.device == "gpu-rays")
    look.samples = args.samples
    look.use_adaptive_sampling, look.adaptive_threshold = True, args.noise
    look.use_denoising, look.denoiser = True, "OPENIMAGEDENOISE"
    # ACCURATE keeps the grain of plaster and stone. FAST smears it, like a painting.
    look.denoising_input_passes, look.denoising_prefilter = "RGB_ALBEDO_NORMAL", "ACCURATE"
    look.denoising_use_gpu = args.device != "cpu"
    look.seed = 7  # the same grain in every frame, so still parts of the film do not flicker
    look.use_animated_seed = False
    # Few bounces and simple haze: a third of the time, and no difference that anybody can see.
    look.max_bounces, look.diffuse_bounces, look.glossy_bounces = 7, 2, 3
    look.transmission_bounces, look.transparent_max_bounces, look.volume_bounces = 6, 12, 0
    if args.shot == "counter":
        # Ice in whisky in a glass is six surfaces deep. With too few bounces it turns black.
        look.max_bounces, look.transmission_bounces = 16, 14
    look.volume_biased, look.volume_step_rate = True, 6
    look.caustics_reflective = look.caustics_refractive = False
    look.blur_glossy = 1.0
    look.sample_clamp_indirect = 5


def main():
    args = options()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    colours = read_tokens(os.path.join(HERE, "..", "src", "styles", "tokens.css"))
    cellar = Cellar(colours, args.art)
    if args.shot == "counter":
        camera(glasses.build(colours, cellar, args.shape), rests=[glasses.rest(i) for i in range(len(glasses.STOPS))])
    elif args.shot == "crate":
        crates.build(colours, cellar)
    else:
        kind = {"evening": args.shot == "dusk", "bare_wall": args.shot == "wall"}
        door = shopfront.build(colours, cellar, args.art, (OPENED, END), **kind)
        roll_up(door)
        camera(PATHS["wall" if args.shot == "wall" else "opening"][args.shape], rests=[OPENED])
    quality(scene, args)
    if args.shot == "crate":
        # A picture without a background, for the page to stand on its own floor.
        scene.render.resolution_x, scene.render.resolution_y = crates.PIXELS
        scene.render.film_transparent, scene.render.use_motion_blur = True, False
        scene.render.image_settings.color_mode = "RGBA"
    first, _, last = args.frames.partition("-")
    os.makedirs(args.out, exist_ok=True)
    for frame in range(int(first), int(last or first) + 1, args.step):
        path = os.path.join(args.out, f"{frame:03d}.png")
        if os.path.exists(path):
            continue  # a stopped render picks up where it left off
        started = time.time()
        scene.frame_set(frame)
        scene.render.filepath = path
        bpy.ops.render.render(write_still=True)
        print(f"DONE {args.shot} {args.shape} {frame} in {time.time() - started:.1f}s", flush=True)


main()
