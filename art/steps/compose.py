# Program name : compose.py
# Description  : Build the two photos beside the Fix and rebuild steps.
# Author       : Exanes, Evan Prens
# Date Compiled: 2026-12-11
#
# History
# Date          Description                       Programmer name
# 2026-12-11    Initial Implementation            EPPE
#
# Run from the repository root:  python3 art/steps/compose.py

import sys

from PIL import Image, ImageFilter

sys.path.insert(0, 'art/faults')
from compose import corners, green_mask, warp  # noqa: E402


def save(picture, name, crop):
    """Crop a 3:2 window (left, top, width) and save it at 900 x 600."""
    left, top, width = crop
    box = (left, top, left + width, top + round(width * 2 / 3))
    picture.crop(box).resize((900, 600), Image.LANCZOS).save(f'public/steps/{name}.webp', quality=82, method=6)


def screen_shot():
    """Cut the practice site's first screen at the full width, in laptop shape."""
    shot = Image.open('public/gallery/samplefix-after-desktop.webp').convert('RGB')
    return shot.crop((0, 0, shot.width, min(shot.height, round(shot.width / 1.5))))


def fix_photo():
    """Place the real screenshot on the green laptop screen."""
    photo = Image.open('art/steps/scene-fix.jpg').convert('RGB')
    mask = green_mask(photo)
    screen = warp(screen_shot(), corners(mask, 1.012), photo.size)
    save(Image.composite(screen, photo, mask.filter(ImageFilter.MaxFilter(5))), 'fix', (80, 30, 1500))


fix_photo()
save(Image.open('art/steps/scene-rebuild.jpg').convert('RGB'), 'rebuild', (0, 20, 1600))
