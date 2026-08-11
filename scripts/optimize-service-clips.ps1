# Transcode the raw stock downloads in stock-source/ into the loop.mp4 + poster.jpg
# pairs that public/stock-media/services/<SERVICE>/ ships.
#
# 1080p, native frame rate (capped at 30), silent, trimmed to 10s, faststart.
#
# CRF 22 is the floor, not a starting point: these are full-bleed panels behind
# large type at `grade="hot"`, and an earlier 720p/CRF-30 pass was visibly soft on
# a desktop viewport. Do not trade quality back for bytes here — trim the duration
# or replace a high-motion clip instead.
#
# Never upscale: STAGE's source is natively 720p and `min()` leaves it there.
# Every source is 16:9, so scaling needs no crop.
#
# ponytail: H.264 only. No WebM/AV1 sibling — a second codec doubles the asset
# count and the encode time to shave a few hundred KB off a decorative background.
$src = Join-Path $PSScriptRoot '..\stock-source'
$out = Join-Path $PSScriptRoot '..\public\stock-media\services'

Get-ChildItem -Path $src -Directory | ForEach-Object {
  $service = $_.Name
  $source = Get-ChildItem -Path $_.FullName -Filter '*.mp4' | Select-Object -First 1
  if (-not $source) { return }

  $dir = Join-Path $out $service
  New-Item -ItemType Directory -Force $dir | Out-Null
  $loop = Join-Path $dir 'loop.mp4'
  $poster = Join-Path $dir 'poster.jpg'

  ffmpeg -y -loglevel error -i $source.FullName -t 10 `
    -vf "scale='min(1920,iw)':'min(1080,ih)':flags=lanczos,fps='min(30,source_fps)'" `
    -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -profile:v high `
    -movflags +faststart -an $loop

  # Poster is frame 1 of the OPTIMIZED file, so the still and the first played
  # frame are identical — no visible jump when playback starts.
  ffmpeg -y -loglevel error -i $loop -frames:v 1 -q:v 3 $poster

  $dims = ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 $loop
  "{0,-11} {1,7:N1} MB source -> {2,6:N2} MB {3}  (+{4:N0} KB poster)" -f `
    $service, ($source.Length / 1MB), ((Get-Item $loop).Length / 1MB), $dims, ((Get-Item $poster).Length / 1KB)
}
