#!/usr/bin/env python3
"""WCAG contrast ratio between two colours.

Usage:
  python3 contrast.py "#1b080b" "#ff6a5c"
  python3 contrast.py "hsl(5,100%,68%)" white
Prints the ratio and whether it passes AA for body text (4.5), large text and UI (3.0).
"""
import re, sys, colorsys

NAMED = {"white": "#ffffff", "black": "#000000"}

def parse(c):
    c = NAMED.get(c.strip().lower(), c.strip())
    if c.startswith("#"):
        h = c[1:]
        if len(h) == 3:
            h = "".join(ch * 2 for ch in h)
        return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    m = re.match(r"hsla?\(\s*([\d.]+)[ ,]+([\d.]+)%[ ,]+([\d.]+)%", c)
    if m:
        h, s, l = float(m[1]) / 360, float(m[2]) / 100, float(m[3]) / 100
        return colorsys.hls_to_rgb(h, l, s)
    m = re.match(r"rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)", c)
    if m:
        return tuple(float(m[i]) / 255 for i in (1, 2, 3))
    raise ValueError(f"can't read colour: {c}")

def lum(rgb):
    def ch(v):
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = (ch(v) for v in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def ratio(a, b):
    la, lb = sorted((lum(parse(a)), lum(parse(b))), reverse=True)
    return (la + 0.05) / (lb + 0.05)

if __name__ == "__main__":
    if len(sys.argv) != 3:
        print(__doc__); sys.exit(1)
    r = ratio(sys.argv[1], sys.argv[2])
    print(f"{r:.2f}:1  body text {'PASS' if r >= 4.5 else 'FAIL'}  large text/UI {'PASS' if r >= 3 else 'FAIL'}")
