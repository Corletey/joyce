# 0005: The films are videos that run from stop to stop

- Status: accepted
- Date: 31 December 2026
- Replaces: the second point of the decision in [0004](0004-films-made-in-advance.md), about how films are
  stored and shown. The rest of 0004 stands.

## Why a decision was needed

At first the visitor moved the camera by scrolling: every scroll position had a picture of its own. The
owner saw blurred pictures instead of the sharp motion of the cinema, and there were three causes:

- **The picture could stop anywhere.** Motion blur looks natural while things move. When the visitor
  stopped to read, a frame that was blurred on purpose stood still and looked like a bad photo.
- **The pictures were small.** Separate pictures take up far more data than a video. To keep the download
  bearable they were 1,280 pixels across, on screens that have 1,920 or more.
- **Nobody scrolls evenly,** so the camera moved in jerks.

## Decision

- The camera has one stop for each panel of words. While it rests there, the page shows a sharp still
  picture.
- When the next words come up, the camera travels to their stop as a film. It plays the whole move at 24
  pictures a second, and hurries only when the visitor is already further ahead.
- The films are ordinary video files (H.264 in MP4). Every browser and phone plays these with its own
  chip, which is smooth and saves the battery.
- A film that can be travelled in both directions exists twice, forwards and backwards. Browsers cannot
  play a video backwards.

## Other options

- **Keep following the scroll, with larger pictures.** The download would grow several times over, and the
  blurred picture would still stand still whenever the visitor does.
- **Leave out the motion blur.** Then every picture is sharp, but the movement looks like a slide show.
- **A newer kind of video, such as AV1.** Smaller files, but older phones cannot play them.
- **Fade on the way back instead of a second film.** Kept as the fallback for as long as the second film
  is still loading.

## What follows

- What stands still is always sharp, and what is blurred is always moving.
- The second film doubles the data for visitors who scroll on the home page. It loads only when the camera
  has left its first stop, and people who save data get neither. A test limits the size of the first
  ones.
- A film cannot stop between two stops. When the visitor turns round half way, the move is finished
  quickly and the camera comes back.
- Automatic browser tests need Google Chrome, because the Chromium that comes with the test tool cannot
  play H.264.
