"""
make_drip_images.py  —  Syntax & Sip journey card drip images
==============================================================
Generates transparent-bottom PNGs matching the reference mockup exactly.

Reference analysis (from the provided 1012×482 mockup image):
  - Each card is approx 295px wide in the reference
  - The drip bottom edge begins at approximately y=255–265 (53-55% of ref height)
  - Each card has 4-5 drip lobes
  - Each lobe is approximately 55-65px wide in the reference
  - Lobe depth (peak-to-trough): approximately 35-45px in the reference
  - The shape is a smooth sinusoidal wave — both the drip peaks AND the
    gaps between them are rounded (the gap curves upward, not flat)
  - No sharp corners anywhere along the bottom edge

Scaling to source photos (1200×896):
  - Reference card width ~295px → source width 1200px → scale factor ~4.07×
  - Lobe width in source: ~55px × 4.07 = ~224px
  - 4-5 lobes across 1200px = one lobe every ~240-300px
  - Lobe depth in source: ~40px × (896/482 height scale) = ~74px
    But we want the drips to be more visually prominent, so we use ~90-110px

The boundary is generated as a pure sinusoidal wave evaluated per-column.
No Gaussians, no random sampling, no teardrops.
"""

import math
from pathlib import Path
from PIL import Image
import numpy as np

ASSETS = Path("src/assets")

SOURCES = [
    ("corner.png", "corner-drip.png"),
    ("sip.jpg",    "sip-drip.png"),
    ("squad.png",  "squad-drip.png"),
]

# ── Wave parameters ───────────────────────────────────────────────────────────
# The drip boundary is modelled as:
#   y(x) = baseline_y + amplitude × (1 - cos(2π × (x - phase) / period)) / 2
#
# This gives a smooth sinusoidal wave:
#   - At wave crests (gap between drips): y = baseline_y         (highest up)
#   - At wave troughs (drip peaks):       y = baseline_y + amplitude  (lowest)
#
# Parameters per image:
#   baseline_frac : where the wave crests sit (fraction of image height)
#   amplitude_px  : drip depth in pixels
#   period_px     : wavelength (one full lobe + one gap) in pixels
#   phase_px      : horizontal offset so lobes are centred nicely

# Reference observation: 4-5 lobes across ~295px ref width → ~295/4.5 = 65px per period
# At 1200px source: 65 × (1200/295) ≈ 265px per period
# This gives ~4.5 full periods = 4-5 visible drips across the image

WAVE_SPECS = {
    "corner-drip.png": dict(
        baseline_frac = 0.755,   # crests at 75.5% down
        amplitude_px  = 95,      # drip depth (px in source image)
        period_px     = 268,     # one drip + one gap width
        phase_px      = 60,      # shift so first drip isn't at the very edge
    ),
    "sip-drip.png": dict(
        baseline_frac = 0.750,
        amplitude_px  = 100,
        period_px     = 260,
        phase_px      = 40,
    ),
    "squad-drip.png": dict(
        baseline_frac = 0.755,
        amplitude_px  = 92,
        period_px     = 272,
        phase_px      = 75,
    ),
}

FEATHER_PX = 8   # pixels of soft fade at the drip edge


def build_mask(img_w: int, img_h: int, spec: dict) -> np.ndarray:
    """
    Returns a uint8 numpy array (img_h × img_w) as the alpha mask.
    255 = opaque (keep), 0 = transparent (cut).
    """
    baseline_y = img_h * spec["baseline_frac"]
    amp        = spec["amplitude_px"]
    period     = spec["period_px"]
    phase      = spec["phase_px"]

    # Compute the drip boundary y-coordinate for each column
    # y_boundary(x) = baseline_y + amp × (1 - cos(2π(x-phase)/period)) / 2
    # This ranges from baseline_y (crest) to baseline_y+amp (trough)
    x_arr       = np.arange(img_w, dtype=np.float64)
    y_boundary  = baseline_y + amp * (1.0 - np.cos(2.0 * math.pi * (x_arr - phase) / period)) / 2.0

    # Build the full mask
    y_arr = np.arange(img_h, dtype=np.float64).reshape(img_h, 1)  # column vector
    dist  = y_arr - y_boundary                                      # (img_h × img_w)

    # Hard region: fully opaque above boundary, transparent below
    mask = np.where(dist <= 0, 255, 0).astype(np.float64)

    # Feather: smooth cosine transition over FEATHER_PX pixels below boundary
    feather_zone = (dist > 0) & (dist <= FEATHER_PX)
    t = dist[feather_zone] / FEATHER_PX
    mask[feather_zone] = 255 * 0.5 * (1 + np.cos(np.pi * t))

    return mask.astype(np.uint8)


def process(src_name: str, dst_name: str):
    src_path = ASSETS / src_name
    dst_path = ASSETS / dst_name
    spec     = WAVE_SPECS[dst_name]

    img = Image.open(src_path).convert("RGBA")
    img_w, img_h = img.size

    print(f"  {src_name}  ({img_w}×{img_h})  →  {dst_name}")

    mask_arr = build_mask(img_w, img_h, spec)

    # Apply mask: new alpha = min(original alpha, mask)
    r, g, b, orig_a = img.split()
    orig_a_arr = np.array(orig_a, dtype=np.uint8)
    new_a_arr  = np.minimum(orig_a_arr, mask_arr)

    result = Image.merge("RGBA", (r, g, b, Image.fromarray(new_a_arr, "L")))
    result.save(dst_path, "PNG")

    # Verification
    top_a = int(result.getpixel((img_w // 2, 50))[3])
    bot_a = int(result.getpixel((img_w // 2, img_h - 10))[3])

    # Check a few columns at different wave phases to confirm drips
    baseline_y = int(img_h * spec["baseline_frac"])
    crest_x    = int(spec["phase_px"])          # wave crest (gap, should be opaque at baseline)
    trough_x   = int(spec["phase_px"] + spec["period_px"] / 2)  # trough (drip tip)
    crest_a    = int(result.getpixel((crest_x,   baseline_y + 20))[3])
    trough_a   = int(result.getpixel((trough_x,  baseline_y + int(spec["amplitude_px"] * 0.7)))[3])

    print(f"    top={top_a}  bottom={bot_a}  "
          f"gap@baseline+20={crest_a}(expect 0)  "
          f"drip@70%depth={trough_a}(expect 255)  "
          f"{dst_path.stat().st_size // 1024}KB")

    assert top_a > 200,   "ERROR: top not opaque"
    assert bot_a == 0,    "ERROR: bottom not transparent"
    assert crest_a == 0,  "ERROR: gap between drips is not transparent"
    assert trough_a > 200,"ERROR: inside drip is not opaque"
    print(f"    ✓ all checks passed")


if __name__ == "__main__":
    print("Generating drip-edge images matching reference mockup…\n")
    for src, dst in SOURCES:
        process(src, dst)
    print("\nDone.")
