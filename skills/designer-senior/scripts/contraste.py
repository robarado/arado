#!/usr/bin/env python3
"""Calcula a razão de contraste WCAG 2.x entre pares de cores hex.
Uso: python3 scripts/contraste.py "#1F2A2E" "#F7F4EE" [mais pares...]
Só biblioteca padrão. Fórmula de luminância relativa da WCAG 2.2."""
import sys

def lum(hexcolor):
    h = hexcolor.strip().lstrip('#')
    if len(h) == 3:
        h = ''.join(ch * 2 for ch in h)
    if len(h) != 6:
        raise ValueError(f"cor inválida: {hexcolor}")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    c = [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]

def ratio(a, b):
    la, lb = lum(a), lum(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)

def main(args):
    if len(args) < 2 or len(args) % 2:
        print(__doc__)
        return 1
    for a, b in zip(args[0::2], args[1::2]):
        r = ratio(a, b)
        normal = "OK" if r >= 4.5 else "FALHA"
        grande = "OK" if r >= 3 else "FALHA"
        print(f"{a} x {b}: {r:.2f}:1 | texto normal (4,5): {normal} | texto grande/UI (3,0): {grande}")
    return 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
