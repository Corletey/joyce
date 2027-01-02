# The studio

The shop, the bottles and the crates on the website are not photographs. They are 3D models, built by the
scripts in this folder and filmed with a virtual camera. This way the pictures use the shop's own
colours and lettering, nobody else's copyright is involved, and the camera can move.

**You do not need any of this to run or change the website.** The finished films and pictures are in
`src/assets/films` and `src/assets/scenes`. Come here only to change what they show.

## How it works

[Blender](https://www.blender.org) is a free 3D program. It can be told what to do by scripts, so the
scenes here are text files that can be reviewed like any other code. There is no Blender file to open.

1. `art.mjs` draws the flat artwork that the models wear: bottle labels, and the name on the shutter.
2. `render.py` builds a scene in Blender and turns it into pictures, called frames. Working out one frame
   is called rendering. Blender follows rays of light through the scene, which is why it looks real and why
   it is slow.
3. `pack.mjs` makes the still pictures smaller, and asks Blender to join the frames of each film into an
   ordinary video file (`film.py`).
4. In the browser the camera rests at a few places, called stops, where a sharp still picture is shown.
   `src/scripts/film-player.ts` plays the film from one stop to the next.

| File           | What it makes                                                              |
| -------------- | -------------------------------------------------------------------------- |
| `kit.py`       | The tools that all scenes share: shapes, paint, glass, cloth, leaves, haze |
| `bottles.py`   | Bottles, cans, glasses, ice, the gift box, and shelves full of them        |
| `shopfront.py` | Film 1, "opening": the shop from the street to the counter                 |
| `glasses.py`   | Film 2, "counter": five occasions along a polished counter                 |
| `crates.py`    | The crates that stack up in the party section                              |
| `film.py`      | Joins finished frames into a video file                                    |
| `pack.mjs`     | Turns the frames into the files the website uses                           |
| `make.mjs`     | Runs all the steps, with the settings that were used for the site          |
| `invitations/` | Cloth, paper and flowers of the invitations. It has a README of its own    |
| `share.mjs`    | The signs in the pictures beside all other links. Needs no Blender         |
| `logo.mjs`     | Hands out the logo in other colours. The drawings are in `src/assets/logo` |
| `icons.mjs`    | The icons for browser tabs, phones and search engines. Needs no Blender    |

## Making everything again

You need Blender 5.2 (the portable version is enough), Google Chrome and the project itself.

```sh
node studio/make.mjs "C:/path/to/blender.exe" gpu-rays
```

The last word is the part of the computer that does the work. `cpu` works everywhere and is the slowest.
`gpu` and `gpu-rays` use an Intel graphics chip. `gpu-rays` is the fastest, but some drivers crash with it.
For another make of chip change `ONEAPI` in `render.py`.

On a laptop with an Intel graphics chip one frame took 20 to 30 seconds while nobody used the laptop, and
a minute or more while it was in use. The whole set, about 450 frames, takes three to seven hours, so
plug the laptop in and start in the evening. You can stop at any time: frames that exist are not made
again. They are kept in `studio/out`, which Git ignores. Delete a folder there to make that part again.

To try something out, render one small frame:

```sh
node studio/art.mjs studio/out/art
blender --background --factory-startup --python studio/render.py -- \
  --shot counter --shape wide --frames 31 --scale 50 --samples 16 \
  --art studio/out/art --out studio/out/try
```

To pack one film or picture instead of all, add its name:

```sh
node studio/pack.mjs studio/out "C:/path/to/blender.exe" counter
```

## What each effect is for

| Effect                | Where to see it                                | How it is made                                            |
| --------------------- | ---------------------------------------------- | --------------------------------------------------------- |
| Hard-surface modeling | Bottles, crates, shutter, shelves              | Turned outlines and boxes with soft edges: `kit.py`       |
| Displacement mapping  | Trowelled plaster, dented shutter, awning, ice | Points of the surface really move: `rough()` and others   |
| Golden hour lighting  | Every scene                                    | A low orange sun and a blue sky: `sunlight()` and `sky()` |
| Volumetric haze       | The beam of light through the shop door        | Thin smoke that catches light: `haze()`                   |
| Planar reflections    | Bottles mirrored in the counter and the floor  | Polished stone, traced by Blender                         |
| Particle systems      | Dust in the light, bubbles in the glasses      | Hundreds of small balls on their own paths: `dust()`      |
| Motion blur           | The shutter rolling up, the camera on the move | The camera "sees" half of the time of each frame          |
| Depth of field        | Sharp bottles in front of soft shelves         | A wide lens opening: the last number in `PATHS`           |

## Changing something

- **A colour:** change `src/styles/tokens.css` and make everything again. The scenes read their paint
  from it. Until then the page and the pictures no longer match.
- **The name or a label:** `art.mjs`, then the scenes in which it appears.
- **Where the camera goes:** `PATHS` in `render.py` for film 1 and `STOPS` in `glasses.py` for film 2.
- **Where it stops, or how long it travels:** also change `JOBS` in `make.mjs`, and `FILMS` and
  `SCENES` in `pack.mjs`. There must be one stop for each panel of words on the home page.
- **How large the files are:** `scale` in `make.mjs` for the size of the picture, and `SHAPES` in
  `pack.mjs` for its quality. A test fails when the films together become too large for a phone on mobile
  data.

## Things we learned

- **Motion blur looks good only while the picture moves.** The first films followed the scroll. When the
  visitor stopped, a frame that was blurred on purpose stood still, and it looked like a bad photo. Now
  the camera comes to a full stop before every still picture.
- **Sunset light changes paint.** Orange light on pale blue paint looks like cream. `under()` works out
  which paint looks right once the light has coloured it.
- **Two faces in exactly the same place turn black.** Make one a little shorter.
- **Clear glass needs something bright behind it,** or it renders black. The water bottles in the crates are
  pale blue plastic for this reason.
- **Ice in whisky in a glass is many surfaces deep.** The counter scene allows more bounces of light.
- **Use Cycles, not EEVEE.** EEVEE, Blender's fast renderer, let sunlight leak through the walls.
- **No real brand appears.** The pictures advertise the shop, and the labels are our own.
