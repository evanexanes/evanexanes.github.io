# Program name : compose.py
# Description  : Build the four pictures on the "Who this is for" cards.
# Author       : Exanes, Evan Prens
# Date Compiled: 2026-12-11
#
# History
# Date          Description                       Programmer name
# 2026-12-11    Initial Implementation            EPPE
#
# Run from the repository root:  python3 art/fit/compose.py

import os
import sys

from PIL import Image, ImageFilter

sys.path.insert(0, 'art/faults')
from compose import corners, green_mask, warp  # noqa: E402

# Card name and the crop (left, top, width) of its 4:3 window in the scene photo.
CARDS = [
    ('shop', (100, 0, 1440)),
    ('site', (120, 110, 1360)),
    ('time', (60, 51, 1440)),
    ('quiet', (40, 51, 1440)),
]


def screen_shot():
    """Cut the travel blog's first screen at full width, in laptop shape."""
    shot = Image.open('public/gallery/blog-home-desktop.webp').convert('RGB')
    return shot.crop((0, 0, shot.width, min(shot.height, round(shot.width / 1.5))))


def compose(name, crop):
    """Crop one scene and save it at 800 x 600."""
    photo = Image.open(f'art/fit/scene-{name}.jpg').convert('RGB')
    if name == 'site':
        # Place the real screenshot on the green laptop screen.
        mask = green_mask(photo)
        screen = warp(screen_shot(), corners(mask, 1.012), photo.size)
        photo = Image.composite(screen, photo, mask.filter(ImageFilter.MaxFilter(5)))
    left, top, width = crop
    box = (left, top, left + width, top + round(width * 3 / 4))
    os.makedirs('public/fit', exist_ok=True)
    photo.crop(box).resize((800, 600), Image.LANCZOS).save(f'public/fit/{name}.webp', quality=82, method=6)


for card in CARDS:
    compose(*card)
