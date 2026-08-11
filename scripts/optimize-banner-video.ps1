# Transcode the raw banner commercial in stock-source/banner/ into the loop.mp4 +
# poster.jpg pair that public/stock-media/banner/ ships.
#
# 1080p, native frame rate (capped at 30), faststart — and unlike the service
# clips, WITH SOUND and at full length.
#
# The filename the client ships carries a date (…_UPDATE_08_11.mp4), so there
# will be a v2. Drop it in stock-source/banner/ and re-run this.
#
# Three deliberate differences from optimize-service-clips.ps1:
#   No -t trim   — it is an edited 48s spot with a beginning and an end.
#   No -an       — the sound design is the point. AAC 128k costs ~750 KB.
#   CRF 27 not 22 — measured, not guessed. This is high-motion editorial at 48s,
#                   so CRF 22 lands at 25 MB. SSIM against the client master:
#                   CRF 23 -> 0.9903 (24.7 MB), CRF 27 -> 0.9856 (16.5 MB).
#                   Five thousandths of SSIM for a third of the bytes, on
#                   footage almost no type sits over. Re-measure before moving
#                   it; do not drop resolution, this plays full-bleed.
$src = Join-Path $PSScriptRoot '..\stock-source\banner'
$out = Join-Path $PSScriptRoot '..\public\stock-media\banner'

$source = Get-ChildItem -Path $src -Filter '*.mp4' | Select-Object -First 1
if (-not $source) { throw "No .mp4 in $src" }

New-Item -ItemType Directory -Force $out | Out-Null
$loop = Join-Path $out 'loop.mp4'
$poster = Join-Path $out 'poster.jpg'

ffmpeg -y -loglevel error -i $source.FullName `
  -vf "scale='min(1920,iw)':'min(1080,ih)':flags=lanczos,fps='min(30,source_fps)'" `
  -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -profile:v high `
  -c:a aac -b:a 128k -ac 2 `
  -movflags +faststart $loop

# Poster is frame 1 of the OPTIMIZED file, so the still and the first played
# frame are identical — no visible jump when playback starts.
ffmpeg -y -loglevel error -i $loop -frames:v 1 -q:v 3 $poster

$dims = ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 $loop
"{0,7:N1} MB source -> {1,6:N2} MB {2}  (+{3:N0} KB poster)" -f `
  ($source.Length / 1MB), ((Get-Item $loop).Length / 1MB), $dims, ((Get-Item $poster).Length / 1KB)
