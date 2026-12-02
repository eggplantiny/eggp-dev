# Essay share art

These language-independent SVG masters pair with localized `ogImageAlt`
frontmatter. Keep the artwork text-free and export to PNG for social crawlers.

From the repository root, export any changed masters with FFmpeg and librsvg:

```sh
for source in src/assets/share-art/*.svg; do
  name=${source##*/}
  ffmpeg -v error -y -i "$source" -frames:v 1 -pix_fmt rgb24 "public/og/essays/${name%.svg}.png"
done
```

The cards are 1200 × 627, with the subject inside the central crop area.
