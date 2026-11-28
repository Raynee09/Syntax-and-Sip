"""
extract_and_apply_drip.py
=========================
Extracts the exact drip silhouette from the reference mockup image and applies
it as an alpha mask to each of the three original source photographs.

Steps:
1. Load the reference image.
2. Find the three card rectangles (white/beige background between/around them).
3. For each card: scan upward from the bottom to find the exact boundary between
   the photograph and the cream background — this IS the drip silhouette.
4. Extract that boundary as a 1-D depth array (one value per column).
5. Scale it to the source photo's dimensions.
6. Apply it as an alpha mask to the source photo, saving a transparent PNG.

The reference background colour is approximately #F3E9DF (soft beige).
Photo regions are significantly darker/more saturated than the background.
"""

from pathlib import Path
from PIL import Image
import numpy as np

# ── Paths ────────────────────────────────────────────────────────────────────
REFERENCE_PATH = Path("scripts/reference_mockup.png")
ASSETS         = Path("src/assets")

SOURCES = [
    ("corner.png", "corner-drip.png"),
    ("sip.jpg",    "sip-drip.png"),
    ("squad.png",  "squad-drip.png"),
]

# Background colour of the reference (soft beige) — anything close to this is bg
BG_COLOR = np.array([243, 233, 223], dtype=np.float32)
BG_THRESHOLD = 28   # Euclidean distance — pixels within this are "background"

# ── Helper ───────────────────────────────────────────────────────────────────

def is_background(rgb: np.ndarray) -> np.ndarray:
    """Returns boolean mask: True where pixel is close to the page background."""
    diff = rgb.astype(np.float32) - BG_COLOR
    dist = np.sqrt((diff**2).sum(axis=-1))
    return dist < BG_THRESHOLD


def find_card_columns(ref_rgb: np.ndarray):
    """
    Identify the left and right x-bounds of each of the three photo cards.
    Strategy: for each column, check whether ANY pixel in that column is
    non-background. Cards show up as solid blocks of non-bg pixels.
    Returns list of (x_left, x_right) tuples (3 cards).
    """
    h, w = ref_rgb.shape[:2]
    bg_mask = is_background(ref_rgb)   # shape (h, w), True = background

    # For each column, count non-bg pixels
    non_bg_per_col = (~bg_mask).sum(axis=0)   # shape (w,)

    # A column belongs to a card if it has many non-bg pixels
    # (use threshold = 10% of image height)
    card_col = non_bg_per_col > (h * 0.10)

    # Find contiguous runs of card columns
    cards = []
    in_card = False
    start = 0
    for x in range(w):
        if card_col[x] and not in_card:
            in_card = True
            start = x
        elif not card_col[x] and in_card:
            in_card = False
            cards.append((start, x - 1))
    if in_card:
        cards.append((start, w - 1))

    # Merge very close runs (gap < 20px) — could happen at card edges
    merged = [cards[0]]
    for (l, r) in cards[1:]:
        if l - merged[-1][1] < 20:
            merged[-1] = (merged[-1][0], r)
        else:
            merged.append((l, r))

    if len(merged) != 3:
        print(f"  WARNING: found {len(merged)} card regions, expected 3. Using all.")

    return merged[:3]


def extract_drip_boundary(ref_rgb: np.ndarray, x_left: int, x_right: int) -> np.ndarray:
    """
    For the card spanning columns x_left..x_right, find the exact bottom
    boundary of the photo (the drip silhouette).

    For each column in the card:
      - Scan from the bottom upward
      - The first non-background pixel encountered is the bottom of the drip
      - Record its y-coordinate

    Returns a 1-D array of length (x_right - x_left + 1) containing the
    y-coordinate of the drip bottom in each column.
    """
    h = ref_rgb.shape[0]
    card_w = x_right - x_left + 1
    boundary = np.zeros(card_w, dtype=np.float32)

    bg_mask = is_background(ref_rgb)

    for i, x in enumerate(range(x_left, x_right + 1)):
        col = bg_mask[:, x]      # True = background
        # Scan from the bottom up — find first non-bg pixel
        bottom_y = 0             # default: no photo found
        for y in range(h - 1, -1, -1):
            if not col[y]:       # non-background = photo pixel
                bottom_y = y
                break
        boundary[i] = bottom_y

    return boundary


def apply_drip_mask(src_path: Path, dst_path: Path,
                    boundary_norm: np.ndarray, feather: int = 8):
    """
    Apply the drip boundary as an alpha mask to src_path, saving to dst_path.

    boundary_norm : 1-D array, length = src_width, values in [0,1]
                    representing the drip bottom as a fraction of image height.
                    1.0 = full height (drip goes to very bottom)
                    0.9 = drip ends at 90% of image height

    feather       : pixels of soft fade below the boundary
    """
    src = Image.open(src_path).convert("RGBA")
    sw, sh = src.size

    # Scale boundary to source image dimensions
    # boundary_norm is currently length = card_w_ref. Resample to sw.
    from PIL import Image as PILImage
    # Use 1-D resize via a 1×N image
    bnd_img = PILImage.fromarray(
        (boundary_norm * 65535).clip(0, 65535).astype(np.uint16).reshape(1, -1)
    )
    bnd_resized = bnd_img.resize((sw, 1), PILImage.BILINEAR)
    bnd_arr = np.array(bnd_resized, dtype=np.float32)[0] / 65535.0  # back to [0,1]

    # Convert normalised boundary to actual pixel y in source image
    boundary_px = (bnd_arr * sh).clip(0, sh - 1)

    # Build alpha mask
    alpha = np.zeros((sh, sw), dtype=np.uint8)

    for x in range(sw):
        cutoff = boundary_px[x]  # float y-coordinate
        for y in range(sh):
            dist = y - cutoff    # negative = above boundary (keep), positive = below
            if dist <= 0:
                alpha[y, x] = 255
            elif dist <= feather:
                t = dist / feather
                a = int(255 * 0.5 * (1 + __import__('math').cos(__import__('math').pi * t)))
                alpha[y, x] = a
            else:
                alpha[y, x] = 0

    # Apply mask
    r, g, b, orig_a = src.split()
    orig_a_arr = np.array(orig_a)
    new_a_arr  = np.minimum(orig_a_arr, alpha)
    new_a      = Image.fromarray(new_a_arr, mode="L")

    result = Image.merge("RGBA", (r, g, b, new_a))
    result.save(dst_path, "PNG")

    # Quick verification
    top_a    = result.getpixel((sw // 2, 50))[3]
    bot_a    = result.getpixel((sw // 2, sh - 10))[3]
    print(f"    top_alpha={top_a}  bottom_alpha={bot_a}  "
          f"size={dst_path.stat().st_size // 1024}KB")
    assert top_a > 200, "top of image not opaque"
    assert bot_a == 0,  "bottom of image not transparent"


# ── Main ─────────────────────────────────────────────────────────────────────

def main():
    if not REFERENCE_PATH.exists():
        print(f"ERROR: reference image not found at {REFERENCE_PATH}")
        print("Please save the reference mockup as scripts/reference_mockup.png")
        return

    print(f"Loading reference: {REFERENCE_PATH}")
    ref = Image.open(REFERENCE_PATH).convert("RGB")
    ref_w, ref_h = ref.size
    ref_rgb = np.array(ref, dtype=np.uint8)
    print(f"  Reference size: {ref_w}×{ref_h}")

    # 1. Find the three card column ranges
    print("Locating card columns…")
    cards = find_card_columns(ref_rgb)
    print(f"  Found {len(cards)} cards: {cards}")

    # 2. Extract drip boundary for each card
    for i, ((x_left, x_right), (src_name, dst_name)) in enumerate(zip(cards, SOURCES)):
        print(f"\nCard {i+1}: columns {x_left}–{x_right}  →  {dst_name}")

        boundary_y = extract_drip_boundary(ref_rgb, x_left, x_right)

        # Normalise: boundary_y is a pixel row in the reference image.
        # We want it as a fraction of ref_h so we can scale to any source size.
        boundary_norm = boundary_y / ref_h

        # Diagnostics: print min/max/mean to confirm it looks like a drip
        print(f"  boundary_y  min={boundary_y.min():.0f}  max={boundary_y.max():.0f}  "
              f"mean={boundary_y.mean():.0f}  (ref_h={ref_h})")
        print(f"  boundary_norm  min={boundary_norm.min():.3f}  "
              f"max={boundary_norm.max():.3f}  mean={boundary_norm.mean():.3f}")

        # 3. Apply to source photo
        src_path = ASSETS / src_name
        dst_path = ASSETS / dst_name
        apply_drip_mask(src_path, dst_path, boundary_norm, feather=10)
        print(f"  ✓ saved {dst_path}")

    print("\nDone.")


if __name__ == "__main__":
    main()
