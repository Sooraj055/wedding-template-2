# NOTE: the live intro art (assets/images/intro/*.webp) is now Stitch-generated raster art.
# Running this script overwrites it with the older SVG renders from assets/source/intro/ - only run it to revert.
# Re-exports the opening artwork (doors, frame, leaves, scene) from the editable SVGs in
# assets/source/intro/ to the light-weight WebP files the site uses (assets/images/intro/).
# The SVGs use heavy lighting/grain filters, so the site shows pre-rendered images instead.
# Needs: Google Chrome (or Edge) and ffmpeg on PATH.   Run from the project folder:
#   powershell -ExecutionPolicy Bypass -File tools/render-intro-art.ps1

$root   = Split-Path -Parent $PSScriptRoot
$src    = Join-Path $root 'assets/source/intro'
$out    = Join-Path $root 'assets/images/intro'
$tmp    = Join-Path $env:TEMP 'intro-render'
New-Item -ItemType Directory -Force $tmp | Out-Null

$browser = @(
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $browser) { throw 'Chrome or Edge not found.' }

# name, width, height, has transparency
$items = @(
  @('door', 460, 1978, $false), @('door-right', 460, 1978, $false),
  @('backwater-scene', 1040, 2080, $false),
  @('arch-frame', 1040, 2000, $true), @('arch-leaves', 1040, 2000, $true)
)
foreach ($i in $items) {
  $name, $w, $h, $alpha = $i
  $svg  = (Join-Path $src "$name.svg") -replace '\\', '/'
  $html = Join-Path $tmp "$name.html"
  $png  = Join-Path $tmp "$name.png"
  "<!doctype html><html><head><style>html,body{margin:0;background:transparent;overflow:hidden}img{display:block;width:${w}px;height:${h}px}</style></head><body><img src='file:///$svg'></body></html>" | Out-File -Encoding utf8 $html
  & $browser --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 `
    --default-background-color=00000000 "--window-size=$w,$h" "--screenshot=$png" "file:///$($html -replace '\\','/')" 2>$null | Out-Null
  $fmt = if ($alpha) { 'yuva420p' } else { 'yuv420p' }
  ffmpeg -v error -y -i $png -c:v libwebp -quality 82 -pix_fmt $fmt (Join-Path $out "$name.webp")
  Write-Host "rendered $name.webp"
}
