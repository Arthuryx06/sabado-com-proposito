# prepare-assets.ps1
# Optimizes product images and crops the lifestyle collage into individual photos.
# ASCII-only script to avoid encoding issues.

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$root = Split-Path $PSScriptRoot -Parent
$srcDir = "C:\Users\japan\Downloads"
$imgDir = Join-Path $root "assets\images"
$origDir = Join-Path $imgDir "original"

New-Item -ItemType Directory -Force -Path $imgDir | Out-Null
New-Item -ItemType Directory -Force -Path $origDir | Out-Null

# Locate source files by exact size (avoids accented filenames)
$pngs = Get-ChildItem $srcDir -File -Filter *.png
function Find-BySize($size) {
  $f = $pngs | Where-Object { $_.Length -eq $size } | Select-Object -First 1
  if (-not $f) { throw "File with size $size not found" }
  return $f.FullName
}

$coverSrc   = Find-BySize 2564915   # O Sabado com Proposito em Familia (cover - portrait book)
$comboASrc  = Find-BySize 2321270   # Guia O Sabado com Proposito (combo A)
$comboBSrc  = Find-BySize 2570667   # Guia do Sabado com Proposito (combo B)
$collageSrc = Find-BySize 2846950   # Colagem Familiar (8-photo collage)

Write-Output "Sources found."

# Copy originals (backup)
Copy-Item $coverSrc   (Join-Path $origDir "cover.png")   -Force
Copy-Item $comboASrc  (Join-Path $origDir "combo-a.png") -Force
Copy-Item $comboBSrc  (Join-Path $origDir "combo-b.png") -Force
Copy-Item $collageSrc (Join-Path $origDir "collage.png") -Force

# ---- JPEG encoder ----
$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]88)

function Resize-SaveJpeg($srcPath, $outPath, $maxWidth) {
  $img = [System.Drawing.Image]::FromFile($srcPath)
  try {
    if ($img.Width -le $maxWidth) {
      $newW = $img.Width
      $newH = $img.Height
    } else {
      $ratio = $maxWidth / $img.Width
      $newW = [int]$maxWidth
      $newH = [int]($img.Height * $ratio)
    }
    $bmp = New-Object System.Drawing.Bitmap($newW, $newH)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $g.DrawImage($img, 0, 0, $newW, $newH)
    $g.Dispose()
    $bmp.Save($outPath, $jpegCodec, $encParams)
    $bmp.Dispose()
  } finally {
    $img.Dispose()
  }
  Write-Output ("Saved {0} ({1}px wide)" -f (Split-Path $outPath -Leaf), $maxWidth)
}

# Optimized product images (two sizes for srcset)
Resize-SaveJpeg $coverSrc   (Join-Path $imgDir "cover-800.jpg")   800
Resize-SaveJpeg $coverSrc   (Join-Path $imgDir "cover-1200.jpg")  1200
Resize-SaveJpeg $comboASrc  (Join-Path $imgDir "combo-a-900.jpg")  900
Resize-SaveJpeg $comboASrc  (Join-Path $imgDir "combo-a-1500.jpg") 1500
Resize-SaveJpeg $comboBSrc  (Join-Path $imgDir "combo-b-900.jpg")  900
Resize-SaveJpeg $comboBSrc  (Join-Path $imgDir "combo-b-1500.jpg") 1500

# ---- Crop collage into 8 cells (4 cols x 2 rows) ----
$collage = [System.Drawing.Image]::FromFile($collageSrc)
try {
  $cols = 4; $rows = 2
  $cellW = [int]($collage.Width / $cols)
  $cellH = [int]($collage.Height / $rows)
  for ($r = 0; $r -lt $rows; $r++) {
    for ($c = 0; $c -lt $cols; $c++) {
      $idx = ($r * $cols) + $c + 1
      $rect = New-Object System.Drawing.Rectangle(($c * $cellW), ($r * $cellH), $cellW, $cellH)
      $bmp = New-Object System.Drawing.Bitmap($cellW, $cellH)
      $g = [System.Drawing.Graphics]::FromImage($bmp)
      $g.DrawImage($collage, (New-Object System.Drawing.Rectangle(0,0,$cellW,$cellH)), $rect, [System.Drawing.GraphicsUnit]::Pixel)
      $g.Dispose()
      $out = Join-Path $imgDir ("lifestyle-{0}.jpg" -f $idx)
      $bmp.Save($out, $jpegCodec, $encParams)
      $bmp.Dispose()
    }
  }
  Write-Output "Cropped 8 lifestyle cells."
} finally {
  $collage.Dispose()
}

Write-Output "DONE"
Get-ChildItem $imgDir -File | Select-Object Name, Length
