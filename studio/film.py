"""
Joins finished frames into a video file. pack.mjs runs this and says which frames, in which order.

  blender --background --factory-startup --python studio/film.py -- plan.json

The plan is a list of films: {"folder", "files", "out", "width", "height", "speed", "quality"}.
"""

import json
import os
import sys

import bpy


def write(film):
    scene = bpy.context.scene
    editor = scene.sequence_editor_create()
    for old in list(editor.strips):
        editor.strips.remove(old)
    first, *others = film["files"]
    # The frames already have the size of the film. "FIT" would shrink or enlarge them to the size of the
    # film before this one.
    strip = editor.strips.new_image("Film", os.path.join(film["folder"], first), 1, 1, fit_method="ORIGINAL")
    for name in others:
        strip.elements.append(name)

    scene.frame_start, scene.frame_end = 1, len(film["files"])
    render = scene.render
    render.resolution_x, render.resolution_y = film["width"], film["height"]
    render.resolution_percentage = 100
    render.fps, render.fps_base = film["speed"], 1
    # The frames are finished pictures. Without this Blender would grade their colours a second time.
    scene.display_settings.display_device = "sRGB"
    scene.view_settings.view_transform, scene.view_settings.look = "Standard", "None"
    scene.view_settings.exposure, scene.view_settings.gamma = 0, 1
    scene.sequencer_colorspace_settings.name = "sRGB"

    render.image_settings.media_type = "VIDEO"
    video = render.ffmpeg
    # H.264 is the one kind of video that every browser and phone plays with its own chip.
    video.format, video.codec, video.audio_codec = "MPEG4", "H264", "NONE"
    video.constant_rate_factor, video.custom_constant_rate_factor = "CUSTOM", film["quality"]
    video.ffmpeg_preset = "BEST"
    # A complete picture once a second. The browser can start from there when the camera turns round.
    video.gopsize, video.use_max_b_frames, video.max_b_frames = film["speed"], True, 2
    render.use_file_extension = False
    render.filepath = film["out"]
    bpy.ops.render.render(animation=True)


with open(sys.argv[sys.argv.index("--") + 1], encoding="utf-8") as plan:
    for item in json.load(plan):
        write(item)
        print(f"DONE {item['out']} {os.path.getsize(item['out']) // 1000} kB", flush=True)
