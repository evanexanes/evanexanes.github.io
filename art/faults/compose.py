# Program name : compose.py
# Description  : Place real screenshots on the screens in the scene photos.
# Author       : Exanes, Evan Prens
# Date Compiled: 2026-12-11
#
# History
# Date          Description                       Programmer name
# 2026-12-11    Initial Implementation            EPPE
# 2026-12-11    Allow the helpers to be reused    EPPE
# 2026-12-13    Draw the menu ring in denim       EPPE
#
# Run from the repository root:  python3 art/faults/compose.py

from PIL import Image, ImageChops, ImageDraw, ImageFilter

# The light shade of the site's denim, which shows on the dark header.
RING = (143, 171, 212)

# Card name, scene photo, screenshot, and the crop (left, top, width) in the photo.
CARDS = [
    ('search', 'scene-typing.jpg', 'gallery/samplefix-before-desktop.webp', (0, 0, 1600)),
    ('speed', 'scene-laptop.jpg', 'gallery/samplefix-before-speed-crop.webp', (160, 70, 1280)),
    ('menu', 'scene-tap.jpg', 'gallery/samplefix-before-phone.webp', None),
    ('contact', 'scene-phone.jpg', 'gallery/samplefix-before-phone.webp', (320, 40, 1280)),
]

# Where the menu button sits in the phone screenshot, in its own pixels.
MENU_BUTTON = (727, 200)


def green_mask(photo):
    """Return the screen area: the green region joined to the middle of the green."""
    r, g, b = photo.split()
    mask = ImageChops.darker(r.point(lambda v: 255 if v < 120 else 0),
                             g.point(lambda v: 255 if v > 130 else 0))
    mask = ImageChops.darker(mask, b.point(lambda v: 255 if v < 120 else 0))
    points = [(i % photo.width, i // photo.width) for i, v in enumerate(mask.tobytes()) if v]
    xs = sorted(x for x, _ in points)
    ys = sorted(y for _, y in points)
    ImageDraw.floodfill(mask, (xs[len(xs) // 2], ys[len(ys) // 2]), 128)
    return mask.point(lambda v: 255 if v == 128 else 0)


def corners(mask, grow):
    """Find the four screen corners, pushed outwards to cover rounded edges."""
    pts = [(i % mask.width, i // mask.width) for i, v in enumerate(mask.tobytes()) if v]
    quad = [min(pts, key=lambda p: p[0] + p[1]), max(pts, key=lambda p: p[0] - p[1]),
            max(pts, key=lambda p: p[0] + p[1]), min(pts, key=lambda p: p[0] - p[1])]
    cx = sum(x for x, _ in quad) / 4
    cy = sum(y for _, y in quad) / 4
    return [(cx + (x - cx) * grow, cy + (y - cy) * grow) for x, y in quad]


def solve(matrix, values):
    """Solve a small linear system by Gaussian elimination."""
    n = len(values)
    rows = [row + [value] for row, value in zip(matrix, values)]
    for col in range(n):
        pivot = max(range(col, n), key=lambda r: abs(rows[r][col]))
        rows[col], rows[pivot] = rows[pivot], rows[col]
        for r in range(n):
            if r != col:
                factor = rows[r][col] / rows[col][col]
                rows[r] = [a - factor * b for a, b in zip(rows[r], rows[col])]
    return [rows[i][n] / rows[i][i] for i in range(n)]


def warp(shot, quad, size):
    """Stretch the screenshot onto the four corners found in the photo."""
    src = [(0, 0), (shot.width, 0), (shot.width, shot.height), (0, shot.height)]
    matrix, values = [], []
    for (x, y), (u, v) in zip(quad, src):
        matrix.append([x, y, 1, 0, 0, 0, -u * x, -u * y])
        matrix.append([0, 0, 0, x, y, 1, -v * x, -v * y])
        values += [u, v]
    return shot.transform(size, Image.PERSPECTIVE, solve(matrix, values), Image.BICUBIC)


def compose(name, scene, shot_path, crop):
    """Build one card picture and save it at 900 x 600."""
    photo = Image.open(f'art/faults/{scene}').convert('RGB')
    shot = Image.open(f'public/{shot_path}').convert('RGB')
    if name == 'menu':
        # One denim ring marks the button, which is too small to see otherwise.
        x, y = MENU_BUTTON
        ImageDraw.Draw(shot).ellipse([x - 52, y - 52, x + 52, y + 52], outline=RING, width=12)
    mask = green_mask(photo)
    quad = corners(mask, 1.012)
    screen = warp(shot, quad, photo.size)
    out = Image.composite(screen, photo, mask.filter(ImageFilter.MaxFilter(5)))
    if crop is None:
        # Close in on the top of the phone and the reaching finger.
        width = 880
        right_x, right_y = quad[1]
        crop = (max(0, int(right_x - width * 0.55)), max(0, int(right_y - width * 0.12)), width)
    left, top, width = crop
    width = min(width, photo.width - left)
    height = min(round(width * 2 / 3), photo.height - top)
    out = out.crop((left, top, left + width, top + height)).resize((900, 600), Image.LANCZOS)
    out.save(f'public/faults/{name}.webp', quality=82, method=6)
    print(name, 'screen corners', [(round(x), round(y)) for x, y in quad], 'crop', (left, top, width, height))


if __name__ == '__main__':
    for card in CARDS:
        compose(*card)
