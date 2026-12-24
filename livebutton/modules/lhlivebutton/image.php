<?php
include 'extension/livebutton/modules/lhlivebutton/online.php';

$key = $isOnline ? 'online' : 'offline';
$text = isset($_GET[$key]) && is_string($_GET[$key]) && $_GET[$key] !== ''
    ? mb_substr($_GET[$key], 0, 30) : 'Live chat ' . $key;

header('Cache-Control: no-cache, no-store, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('Expires: 0');
header('Content-Type: image/png');

// Draw the same compact pill used by the website button at 2x resolution.
$img = imagecreatetruecolor(480, 120);
// Blending must be off, otherwise a transparent fill leaves the background black.
imagealphablending($img, false);
imagesavealpha($img, true);
imagefill($img, 0, 0, imagecolorallocatealpha($img, 0, 0, 0, 127));

// Older signatures pass theme=light/dark for both automatic and fixed modes.
// Use the neutral palette for those URLs. New fixed selections pass palette explicitly.
$theme = isset($_GET['palette']) && is_string($_GET['palette']) ? $_GET['palette'] : 'neutral';
$dark = $theme === 'dark';
$neutral = $theme !== 'dark' && $theme !== 'light';
$border = $isOnline ? imagecolorallocate($img, 54, 153, 85) : ($neutral ? imagecolorallocate($img, 119, 137, 153) : imagecolorallocate($img, $dark ? 89 : 184, $dark ? 97 : 189, $dark ? 104 : 194));
$fill = $neutral ? imagecolorallocate($img, 65, 84, 102) : ($dark ? imagecolorallocate($img, 35, 38, 43) : imagecolorallocate($img, 255, 255, 255));

// The pill is drawn 4x larger and scaled down to get smooth edges.
$big = imagecreatetruecolor(1920, 480);
imagealphablending($big, false);
imagefill($big, 0, 0, ($fill & 0xFFFFFF) | (127 << 24));
$pill = function ($inset, $color) use ($big) {
    $diameter = 4 * (120 - 2 * $inset);
    $radius = (int)($diameter / 2);
    imagefilledellipse($big, 240, 240, $diameter, $diameter, $color);
    imagefilledellipse($big, 1680, 240, $diameter, $diameter, $color);
    imagefilledrectangle($big, 240, 240 - $radius, 1680, 240 + $radius - 1, $color);
};
$pill(0, $border);
$pill(2, $fill);
imagecopyresampled($img, $big, 0, 0, 0, 0, 480, 120, 1920, 480);
imagealphablending($img, true);

// Draw the cyan outlined chat icon on the left.
$icon = imagecolorallocate($img, 69, 195, 230);
imagesetthickness($img, 3);
imagearc($img, 54, 46, 10, 10, 180, 270, $icon);
imagearc($img, 82, 46, 10, 10, 270, 360, $icon);
imagearc($img, 82, 68, 10, 10, 0, 90, $icon);
imagearc($img, 54, 68, 10, 10, 90, 180, $icon);
imageline($img, 54, 41, 82, 41, $icon);
imageline($img, 87, 46, 87, 68, $icon);
imageline($img, 82, 73, 54, 73, $icon);
imageline($img, 49, 46, 49, 68, $icon);
imageline($img, 49, 68, 44, 78, $icon);
imageline($img, 44, 78, 60, 73, $icon);
imagesetthickness($img, 1);

$font = realpath('extension/livebutton/design/livebuttontheme/fonts/DejaVuSans-Bold.ttf');
$size = 28;
$maxWidth = 286;
do {
    $box = imagettfbbox($size, 0, $font, $text);
    $textWidth = $box[2] - $box[0];
} while ($textWidth > $maxWidth && --$size > 18);
$textColor = $neutral ? imagecolorallocate($img, 245, 248, 251) : ($dark ? imagecolorallocate($img, 168, 168, 168) : imagecolorallocate($img, 85, 88, 91));
imagettftext($img, $size, 0, 104, 70, $textColor, $font, $text);

$dot = $isOnline ? imagecolorallocate($img, 40, 167, 69) : imagecolorallocate($img, 108, 117, 125);
$dotHalo = $isOnline ? imagecolorallocatealpha($img, 40, 167, 69, 88) : imagecolorallocatealpha($img, 108, 117, 125, 92);
imagefilledellipse($img, 424, 60, 24, 24, $dotHalo);
imagefilledellipse($img, 424, 60, 14, 14, $dot);

imagepng($img);
imagedestroy($img);
exit;
