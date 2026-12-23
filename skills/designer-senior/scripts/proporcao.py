#!/usr/bin/env python3
"""proporcao.py — calculadora de sistemas de proporção para web (só biblioteca padrão).

Parte da skill designer-senior (Roberto Arado (aradob)). Licença: MIT (ver LICENSE).

Subcomandos:
  razoes                         lista as razões nomeadas (φ, √φ, intervalos musicais, √2...)
  escala   BASE RAZAO [-a N] [-b N] [--rem 16]
                                 escala modular: BASE·RAZAO^k para k de -b até +a
  dupla    BASE1 BASE2 RAZAO [-a N]
                                 escala de fita dupla (Tim Brown): duas bases, mesma razão
  espaco   UNIDADE [--modo fib|razao] [--razao R] [-n N]
                                 espaçamentos: Fibonacci × unidade, ou unidade·R^k
  colunas  LARGURA [--razao R] [--gutter G]
                                 divide uma largura em parte maior/menor (ex.: 61,8/38,2)
  retangulo LARGURA RAZAO        altura para uma largura (hero, card, imagem) + aspect-ratio
  foco     LARGURA ALTURA        linhas áureas (0,382/0,618) e terços, e seus cruzamentos
  grt      FONTE_PX              referência "Golden Ratio Typography" (Pearson): entrelinha f·φ
                                 ideal na largura (f·φ)² — só o ponto de referência verificado
  fluido   BASE_MIN BASE_MAX RAZAO_MIN RAZAO_MAX [-a N] [-b N] [--vw-min 360] [--vw-max 1440]
                                 tokens CSS com clamp() (escala muda de razão entre telas)
  teste                          roda os autotestes

RAZAO aceita número (1.25) ou nome (phi, raiz-phi, quarta, quinta, terca-maior...).
"""
import argparse
import math
import sys

PHI = (1 + 5 ** 0.5) / 2  # 1,6180339887…

RAZOES = {
    "segunda-menor": (16 / 15, "segunda menor 15:16"),
    "segunda-maior": (9 / 8, "segunda maior 8:9 (Material usa ~1,125 em produto denso)"),
    "terca-menor": (6 / 5, "terça menor 5:6 = 1,2"),
    "terca-maior": (5 / 4, "terça maior 4:5 = 1,25"),
    "raiz-phi": (PHI ** 0.5, "√φ ≈ 1,272 (dois passos = φ)"),
    "quarta": (4 / 3, "quarta justa 3:4 ≈ 1,333"),
    "quarta-aumentada": (2 ** 0.5, "trítono / ISO 216 √2 ≈ 1,414"),
    "raiz-2": (2 ** 0.5, "√2 ≈ 1,414 (papel A4)"),
    "quinta": (3 / 2, "quinta justa 2:3 = 1,5"),
    "sexta-menor": (8 / 5, "sexta menor 5:8 = 1,6 (convergente de Fibonacci)"),
    "phi": (PHI, "proporção áurea φ ≈ 1,618"),
    "sexta-maior": (5 / 3, "sexta maior 3:5 ≈ 1,667"),
    "setima-menor": (16 / 9, "sétima menor 9:16 ≈ 1,778 (vídeo 16:9)"),
    "oitava": (2.0, "oitava 1:2"),
}

FIB = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233]


def razao(valor):
    """Converte nome ou número em razão (float > 1)."""
    v = str(valor).strip().lower().replace("φ", "phi").replace(",", ".")
    if v in RAZOES:
        return RAZOES[v][0]
    if ":" in v:
        a, b = (float(x) for x in v.split(":"))
        r = max(a, b) / min(a, b)
    else:
        r = float(v)
    if r <= 1:
        raise ValueError("a razão precisa ser > 1 (ex.: 1.25, phi, 2:3)")
    return r


def escala(base, r, acima=5, abaixo=2):
    return [(k, base * r ** k) for k in range(-abaixo, acima + 1)]


def escala_dupla(b1, b2, r, acima=5):
    vals = set()
    for b in (b1, b2):
        for k in range(-2, acima + 1):
            vals.add(round(b * r ** k, 3))
    return sorted(vals)


def espacos(unidade, modo="fib", r=PHI, n=8):
    if modo == "fib":
        return [unidade * f for f in FIB[:n]]
    return [unidade * r ** k for k in range(n)]


def colunas(largura, r=PHI, gutter=0.0):
    util = largura - gutter
    maior = util * r / (r + 1)
    menor = util - maior
    return maior, menor


def retangulo(largura, r):
    return largura / r


def foco(w, h):
    a, b = 1 - 1 / PHI, 1 / PHI  # 0,382 e 0,618
    aureas_x = (w * a, w * b)
    aureas_y = (h * a, h * b)
    tercos_x = (w / 3, 2 * w / 3)
    tercos_y = (h / 3, 2 * h / 3)
    return aureas_x, aureas_y, tercos_x, tercos_y


def grt(f):
    lh = f * PHI
    largura = lh ** 2
    return lh, largura


def fluido(bmin, bmax, rmin, rmax, acima=5, abaixo=1, vwmin=360, vwmax=1440, rem=16):
    linhas = []
    for k in range(-abaixo, acima + 1):
        mn = bmin * rmin ** k
        mx = bmax * rmax ** k
        lo, hi = sorted((mn, mx))
        slope = (mx - mn) / (vwmax - vwmin)
        inter = mn - slope * vwmin
        nome = f"--step-{k}" if k >= 0 else f"--step-n{-k}"
        expr = (f"clamp({lo / rem:.4f}rem, {inter / rem:.4f}rem + {slope * 100:.4f}vw, "
                f"{hi / rem:.4f}rem)")
        linhas.append((nome, expr, mn, mx))
    return linhas


def fmt(x):
    return f"{x:.2f}".replace(".", ",")


def _teste():
    assert abs(PHI - 1.6180339887) < 1e-9
    assert abs(PHI ** 2 - (PHI + 1)) < 1e-12
    assert abs(1 / PHI - (PHI - 1)) < 1e-12
    assert abs(razao("raiz-phi") ** 2 - PHI) < 1e-12
    assert abs(razao("2:3") - 1.5) < 1e-12 and abs(razao("1,25") - 1.25) < 1e-12
    e = dict(escala(16, PHI, 3, 1))
    assert abs(e[1] - 25.888) < 0.01 and abs(e[2] - 41.888) < 0.01 and abs(e[-1] - 9.889) < 0.01
    m, n = colunas(1000, PHI)
    assert abs(m - 618.03) < 0.01 and abs(n - 381.97) < 0.01 and abs(m / n - PHI) < 1e-9
    m, n = colunas(1200, PHI, 32)
    assert abs(m + n - 1168) < 1e-9 and abs(m / n - PHI) < 1e-9
    assert abs(retangulo(1200, PHI) - 741.64) < 0.01
    lh, w = grt(16)  # Pearson: 16px → 25,88854 / 670,2167 (exemplo do grtcalculator)
    assert abs(lh - 25.88854) < 1e-4 and abs(w - 670.2167) < 1e-3
    assert espacos(4)[:6] == [4, 8, 12, 20, 32, 52]
    ax, ay, tx, ty = foco(1000, 600)
    assert abs(ax[1] - 618.03) < 0.01 and abs(ty[0] - 200) < 1e-9
    fl = fluido(16, 18, 1.2, 1.25, 2, 0)
    assert fl[0][2] == 16 and abs(fl[2][3] - 28.125) < 1e-9
    assert "clamp(1.0000rem" in fl[0][1]
    assert len(escala_dupla(16, 24, PHI, 2)) >= 6
    print("ok — todos os testes passaram")


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = p.add_subparsers(dest="cmd", required=True)
    sp.add_parser("razoes")
    s = sp.add_parser("escala"); s.add_argument("base", type=float); s.add_argument("razao")
    s.add_argument("-a", type=int, default=5); s.add_argument("-b", type=int, default=2)
    s.add_argument("--rem", type=float, default=16)
    s = sp.add_parser("dupla"); s.add_argument("b1", type=float); s.add_argument("b2", type=float)
    s.add_argument("razao"); s.add_argument("-a", type=int, default=4)
    s = sp.add_parser("espaco"); s.add_argument("unidade", type=float)
    s.add_argument("--modo", choices=["fib", "razao"], default="fib"); s.add_argument("--razao", default="phi")
    s.add_argument("-n", type=int, default=8)
    s = sp.add_parser("colunas"); s.add_argument("largura", type=float)
    s.add_argument("--razao", default="phi"); s.add_argument("--gutter", type=float, default=0)
    s = sp.add_parser("retangulo"); s.add_argument("largura", type=float); s.add_argument("razao")
    s = sp.add_parser("foco"); s.add_argument("largura", type=float); s.add_argument("altura", type=float)
    s = sp.add_parser("grt"); s.add_argument("fonte", type=float)
    s = sp.add_parser("fluido")
    for a in ("bmin", "bmax"):
        s.add_argument(a, type=float)
    s.add_argument("rmin"); s.add_argument("rmax")
    s.add_argument("-a", type=int, default=5); s.add_argument("-b", type=int, default=1)
    s.add_argument("--vw-min", type=float, default=360); s.add_argument("--vw-max", type=float, default=1440)
    sp.add_parser("teste")
    a = p.parse_args(argv)

    if a.cmd == "teste":
        _teste()
    elif a.cmd == "razoes":
        for nome, (v, d) in RAZOES.items():
            print(f"{nome:18} {v:.4f}  {d}")
    elif a.cmd == "escala":
        r = razao(a.razao)
        print(f"# escala {fmt(a.base)} px × {r:.4f}")
        for k, v in escala(a.base, r, a.a, a.b):
            print(f"passo {k:+d}: {fmt(v):>8} px = {v / a.rem:.4f}rem  (arredondado: {round(v)} px)")
    elif a.cmd == "dupla":
        r = razao(a.razao)
        print(" · ".join(fmt(v) for v in escala_dupla(a.b1, a.b2, r, a.a)))
    elif a.cmd == "espaco":
        vals = espacos(a.unidade, a.modo, razao(a.razao), a.n)
        print(" ".join(f"{fmt(v)}" for v in vals), "px")
    elif a.cmd == "colunas":
        r = razao(a.razao)
        m, n = colunas(a.largura, r, a.gutter)
        print(f"maior {fmt(m)} px ({m / (m + n) * 100:.1f}%) | menor {fmt(n)} px ({n / (m + n) * 100:.1f}%)"
              f" | gutter {fmt(a.gutter)} px")
        print(f"CSS: grid-template-columns: {r:.3f}fr 1fr; column-gap: {a.gutter:g}px;")
    elif a.cmd == "retangulo":
        r = razao(a.razao)
        h = retangulo(a.largura, r)
        print(f"{fmt(a.largura)} × {fmt(h)} px  |  CSS: aspect-ratio: {r:.4f} / 1;")
    elif a.cmd == "foco":
        ax, ay, tx, ty = foco(a.largura, a.altura)
        print(f"linhas áureas x: {fmt(ax[0])} / {fmt(ax[1])}   y: {fmt(ay[0])} / {fmt(ay[1])}")
        print(f"terços        x: {fmt(tx[0])} / {fmt(tx[1])}   y: {fmt(ty[0])} / {fmt(ty[1])}")
        print("(guias para posicionar o foco; não são lei — ver references/proporcao-e-geometria.md)")
    elif a.cmd == "grt":
        lh, w = grt(a.fonte)
        print(f"fonte {fmt(a.fonte)} px → entrelinha áurea {fmt(lh)} px ({PHI:.3f})"
              f" na largura de referência {fmt(w)} px (≈ {w / (a.fonte * 0.5):.0f} caracteres a 0,5 em)")
        print("Linhas mais estreitas pedem entrelinha menor; mais largas, maior. A fórmula de ajuste"
              " do GRT não foi verificada; confira no olho e mantenha 45–75 caracteres.")
    elif a.cmd == "fluido":
        rmin, rmax = razao(a.rmin), razao(a.rmax)
        print(f"/* escala fluida: {fmt(a.bmin)}px×{rmin:.3f} @ {a.vw_min:g}px → "
              f"{fmt(a.bmax)}px×{rmax:.3f} @ {a.vw_max:g}px — gerado por scripts/proporcao.py */")
        print(":root {")
        for nome, expr, mn, mx in fluido(a.bmin, a.bmax, rmin, rmax, a.a, a.b, a.vw_min, a.vw_max):
            print(f"  {nome}: {expr}; /* {fmt(mn)} → {fmt(mx)} px */")
        print("}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
