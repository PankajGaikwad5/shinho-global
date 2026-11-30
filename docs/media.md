# Adding the client's factory footage and product photos

The client's 29 November mail: *"I'm visiting the Korean factories this week and will send you real factory
footage and product photos. The videographer will be working on the main edit, but I'll send the original
footage separately so you can use suitable short clips across the website. Please keep these quick to load
and working well on mobile."*

This file is the recipe. Nothing in the components needs to change — the site plays whatever `lib/media.js`
points at, through `components/concepts/shared/Video.jsx`.

## 1. What the site can take

Every background clip on the site is played by `shared/Video.jsx`, which already does the mobile work:

- no network at all until the clip is within 300px of the viewport (the `src` is attached lazily)
- pauses when it scrolls off screen, or when its slide is not active
- `muted`, `playsInline`, `preload="none"`, `poster` — so iOS plays it inline and a phone on a slow
  connection shows the poster frame and nothing else
- `prefers-reduced-motion` gets the poster only, and no video is ever fetched

A clip must therefore always ship **with a poster image**. A video without one is a black hole on a phone.

## 2. Encode targets

Match what the stock clips already do, so page weight does not change:

| | target |
|---|---|
| container / codec | MP4, H.264 (baseline or main), `+faststart` |
| size | **1280×720 max** — these are backgrounds, never the subject of a page |
| length | 6–12 seconds, cut so it loops without a jump |
| bitrate | 2–3 Mbps (aim for **under 3 MB per clip**) |
| audio | **none** — strip the track entirely; it is muted anyway and it is dead weight |
| poster | JPEG at 1280×720, q70, from a representative frame |

```
ffmpeg -i source.mov -t 10 -vf "scale=1280:-2" -c:v libx264 -profile:v main -crf 24 \
  -pix_fmt yuv420p -movflags +faststart -an public/video/<name>.mp4
ffmpeg -i public/video/<name>.mp4 -ss 1 -frames:v 1 -q:v 6 public/video/<name>.jpg
```

Photographs: 2000px on the long edge is plenty (the opening bands are the only full-bleed use), JPEG q70.
The deck crops in `public/assets/cast` top out at 730px wide and look soft — real photographs replace them.

## 3. Where to put them

- Files: `public/video/<name>.mp4` + `public/video/<name>.jpg`.
- Register them in **`lib/media.js`**, keeping the existing keys, e.g.

  ```js
  const own = (name) => ({ src: `/video/${name}.mp4`, poster: `/video/${name}.jpg` });
  export const VIDEO = {
    ...,
    line: own("coating-line"),        // replaces the stock mix(...) clip
  };
  ```

  Everything that reads that key picks it up: the homepage, the product pages, the enquiry backgrounds.

## 4. The rules that decide WHERE a clip may be used

From the client's own brief — these are not preferences:

1. **Real, approved footage only for manufacturing.** Unrelated industrial stock must not stand in for our
   production. That is why `Manufacturing` and the process sections currently carry stills, not film: the
   client had supplied none. **The factory footage is exactly what unblocks those sections** — the HUD and
   the recording dot (`live`) were switched off for the same reason and can come back with real film.
2. **No supplier names, customer names, logos or identifying product codes** — in the frame, in the file
   name, or in the metadata. Check the footage frame by frame before publishing: a factory shot will have
   machine badges and labels in it. Strip metadata (`exiftool -all= file.mp4`).
3. **Application imagery is illustrative** — a caption must never read as "a completed customer project".
4. **Partner facilities.** A caption may say the Republic of Korea; it may not say *our factory*.

## 5. After adding clips

- Re-run the audit (it checks every `<video>` is lazy, muted, inline, posterless-free):
  `node <scratchpad>/audit.mjs .` — or just re-read `shared/Video.jsx`, which is where the behaviour lives.
- Watch the total: a page should not pull more than two or three clips. The homepage already runs several.
- `npx next build` and check nothing in `public/video` is unexpectedly large.
