#!/usr/bin/env python3
"""Make a 10-step shade scale (50-900) from one base colour in HSL.

Usage: python3 shades.py <hue 0-360> <saturation %> <lightness %> [name]
The base lands near the step whose lightness is closest. Saturation rises a little
as lightness moves away from 50% so light and dark shades don't look washed out.
Prints CSS custom properties with HSL values and hex for reference.
"""
import sys, colorsys

STEPS = [(50, 97), (100, 93), (200, 85), (300, 75), (400, 64), (500, 54), (600, 45), (700, 36), (800, 26), (900, 16)]

def hexof(h, s, l):
    r, g, b = colorsys.hls_to_rgb(h / 360, l / 100, s / 100)
    return "#%02x%02x%02x" % tuple(round(v * 255) for v in (r, g, b))

def main():
    if len(sys.argv) < 4:
        print(__doc__); sys.exit(1)
    h, s, l = (float(v) for v in sys.argv[1:4])
    name = sys.argv[4] if len(sys.argv) > 4 else "primary"
    base_step = min(STEPS, key=lambda st: abs(st[1] - l))[0]
    for step, sl in STEPS:
        light = l if step == base_step else sl
        sat = min(100, s + abs(light - 50) * 0.15) if step != base_step else s
        print(f"--color-{name}-{step}: hsl({h:g} {sat:.0f}% {light:.0f}%);  /* {hexof(h, sat, light)}{'  base' if step == base_step else ''} */")

if __name__ == "__main__":
    main()
