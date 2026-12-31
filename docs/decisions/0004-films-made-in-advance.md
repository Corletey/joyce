# 0004: The 3D scenes are films made in advance

- Status: accepted. How the films are stored and shown was replaced by
  [0005](0005-films-run-from-stop-to-stop.md) on the same day.
- Date: 31 December 2026

## Why a decision was needed

The owner found the first two designs too much like a template and asked for a real 3D look: modelled
objects, rough plaster, low evening sun, haze, reflections, dust, motion blur and soft backgrounds.
Most visitors come on a phone, often on mobile data, and many of those phones cannot work out such a
scene while the page is open.

## Decision

- Model the shop in [Blender](https://www.blender.org) with scripts, in `studio/`, and render it once, in
  advance.
- Keep each film as separate pictures in one file, and show the picture that belongs to the scroll
  position. The visitor moves the camera by scrolling.
- Give every moment of a film a still picture too. People who prefer less motion, save data or have a very
  slow connection see those and download no film.

## Other options

- **3D drawn live in the browser,** as the first redesign did with one bottle. It needs a large library,
  drains the battery and cannot do haze, soft reflections and depth of field well on an ordinary phone.
- **An ordinary video file.** Smaller, but a video stores most pictures as changes from the one before. It
  stutters when it has to follow a finger in both directions, and phones handle that very differently.
- **Effects made with CSS.** Light, but flat. It is what made the earlier designs look like a template.

## What follows

- The page looks the same on every device, whatever its graphics chip.
- Films cost data. Phones get smaller ones, each loads only when it is near, and a test limits the
  total.
- A change to the scenes takes hours of rendering. A change to words, prices or layout does not.
- The scenes take their colours from `tokens.css`. Change a colour there, and the films must be made
  again.
- No real brand appears in the scenes. Real products are shown with their own photos, on the shelves.
