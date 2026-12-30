<#
=========================================================
  GATHERED · make-web-photos.ps1
  ---------------------------------------------------------
  Makes the web copies of the event photos in images/web/:
  resized, compressed and given one warm look, so a daytime
  picnic and an indoor lunch feel like the same club.

  THE ORIGINALS ARE NEVER CHANGED. This script only reads
  them, and writes new files into images/web/.

  It uses the image tools built into Windows (.NET
  System.Drawing), so nothing needs installing.

  HOW TO RUN IT (from the project folder, in the VS Code terminal):
      powershell -ExecutionPolicy Bypass -File tools\make-web-photos.ps1

  TO ADD A PHOTO: add a line to $photos below, run the script
  again, then use the new files in the HTML.
=========================================================
#>

Add-Type -AssemblyName System.Drawing

# The project folder is one level up from this script's folder.
$project = Split-Path -Parent $PSScriptRoot
$inFolder = Join-Path $project "images"
$outFolder = Join-Path $project "images\web"
New-Item -ItemType Directory -Force $outFolder | Out-Null

<#
  THE PHOTOS
  source = the original file in images/ (or a folder inside it)
  name   = the start of the new file names (lower case, no spaces)
  bright = 1.0 for most photos. Above 1.0 lifts a photo that came
           out too dark (the welcome sign photo is very dim).

  Never add IMG_2272, IMG_2273 or IMG_2275: they aren't Gathered's photos.
#>
$photos = @(
  @{ source = "Gathered2700.jpg";     name = "picnic-guest";       bright = 0.95 },
  @{ source = "Gathered(18of37).jpg"; name = "lunch-group";        bright = 1.05 },
  @{ source = "Gathered(4of37).jpg";  name = "lunch-welcome-sign"; bright = 1.3 },
  @{ source = "IMG_1515.jpg";         name = "lunch-table";        bright = 1.1 },

  # Added 30 December 2026 (in their own folders)
  @{ source = "sunday-lunch-table\01-welcome-sign-and-mural.jpg";          name = "lunch-mural";        bright = 1.0 },
  @{ source = "sunday-lunch-table\02-table-setting-with-gathered-cards.jpg"; name = "lunch-cards";        bright = 1.05 },
  @{ source = "sunday-lunch-table\03-guests-at-the-table.jpg";             name = "lunch-guests";       bright = 1.0 },
  @{ source = "picnic\01-standing-and-talking.jpg";                         name = "picnic-talking";     bright = 0.95 },
  @{ source = "picnic\02-hand-raised-at-the-table.jpg";                     name = "picnic-hand-raised"; bright = 0.95 },
  @{ source = "picnic\03-listening-at-the-table.jpg";                       name = "picnic-listening";   bright = 0.95 },
  @{ source = "picnic\04-four-guests-at-the-table.jpg";                     name = "picnic-four-guests"; bright = 0.95 },
  @{ source = "extra\01-conversation-in-the-park.jpg";                      name = "park-conversation";  bright = 1.0 }
)

# Each photo is saved at these widths (in pixels). The browser picks
# the smaller one on phones and the bigger one on large screens.
$widths = @(480, 640, 1280)

# JPEG quality: 0 to 100. 78 keeps photos sharp but light on mobile data.
$quality = 78

<#
  THE WARM LOOK (a "colour matrix")
  Each row says how much of the original red, green, blue goes into
  the new colour. In short: a little more red, a touch more green,
  less blue, and a soft golden lift in the shadows. Like candlelight.
#>
function New-WarmMatrix([double]$bright) {
  $m = New-Object System.Drawing.Imaging.ColorMatrix
  # How much original RED goes into the new red / green / blue
  $m.Matrix00 = 1.06 * $bright; $m.Matrix01 = 0.02 * $bright; $m.Matrix02 = 0.0
  # How much original GREEN goes into the new red / green / blue
  $m.Matrix10 = 0.03 * $bright; $m.Matrix11 = 0.99 * $bright; $m.Matrix12 = 0.0
  # How much original BLUE goes into the new red / green / blue
  $m.Matrix20 = 0.0;            $m.Matrix21 = 0.0;            $m.Matrix22 = 0.86 * $bright
  # Alpha (see-through) stays the same
  $m.Matrix33 = 1.0
  # A small golden lift added to every pixel (red, green, blue)
  $m.Matrix40 = 0.02; $m.Matrix41 = 0.012; $m.Matrix42 = 0.0
  $m.Matrix44 = 1.0
  return $m
}

# Phone photos store "which way up" separately (EXIF orientation).
# This turns the picture the right way up before resizing.
function Set-Upright([System.Drawing.Image]$img) {
  $orientationId = 0x0112
  if ($img.PropertyIdList -notcontains $orientationId) { return }
  $value = $img.GetPropertyItem($orientationId).Value[0]
  switch ($value) {
    3 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone) }
    6 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipNone) }
    8 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipNone) }
  }
}

# The JPEG encoder, with our quality setting
$jpeg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
  Where-Object { $_.MimeType -eq "image/jpeg" }
$encoderParams = New-Object System.Drawing.Imaging.EncoderParameters 1
$encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
  [System.Drawing.Imaging.Encoder]::Quality, [long]$quality)

foreach ($photo in $photos) {
  $sourcePath = Join-Path $inFolder $photo.source
  if (-not (Test-Path $sourcePath)) {
    Write-Warning "Not found, skipped: $($photo.source)"
    continue
  }

  # Read the original into memory (the file itself is only read)
  $original = [System.Drawing.Image]::FromFile($sourcePath)
  Set-Upright $original

  foreach ($width in $widths) {
    # Never make a photo bigger than it already is
    $w = [Math]::Min($width, $original.Width)
    $h = [int][Math]::Round($original.Height * $w / $original.Width)

    $canvas = New-Object System.Drawing.Bitmap $w, $h
    $canvas.SetResolution(72, 72)
    $g = [System.Drawing.Graphics]::FromImage($canvas)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality

    # The warm look is applied while resizing, in one step
    $attributes = New-Object System.Drawing.Imaging.ImageAttributes
    $attributes.SetColorMatrix((New-WarmMatrix $photo.bright))
    # Stops a faint light line appearing along the edges when resizing
    $attributes.SetWrapMode([System.Drawing.Drawing2D.WrapMode]::TileFlipXY)

    $target = New-Object System.Drawing.Rectangle 0, 0, $w, $h
    $g.DrawImage($original, $target, 0, 0, $original.Width, $original.Height,
      [System.Drawing.GraphicsUnit]::Pixel, $attributes)

    $outPath = Join-Path $outFolder "$($photo.name)-$width.jpg"
    $canvas.Save($outPath, $jpeg, $encoderParams)

    $kb = [Math]::Round((Get-Item $outPath).Length / 1KB)
    Write-Output "Made images/web/$($photo.name)-$width.jpg  ($w x $h, $kb KB)"

    $attributes.Dispose()
    $g.Dispose()
    $canvas.Dispose()
  }

  $original.Dispose()
}

Write-Output "Done. The originals in images/ were not changed."
