#!/usr/bin/env python3
"""Lint determinístico de HTML para pré-preencher a rubrica designer-senior.
Uso: python3 scripts/revisao.py caminho/arquivo.html
Só biblioteca padrão. Sempre encerra com código 0 (é lint, não teste).
Saída em pt-BR, uma linha por achado, pronta para colar na rubrica."""
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

PLACEHOLDER_RE = re.compile(
    r"lorem\s+ipsum|placeholder|texto\s+aqui|sua\s+empresa|company\s+name|"
    r"\[inserir|\[preencher|\[todo\b|coming\s+soon",
    re.I,
)
MARKER_RE = re.compile(r"\[[^\[\]]{2,80}\]")
HEX_RE = re.compile(r"#[0-9a-fA-F]{3,8}\b")
PX_RE = re.compile(r"(?<![\w-])\d+(?:\.\d+)?px\b")
VAR_RE = re.compile(r"var\(--[\w-]+\)")
STYLE_BLOCK_RE = re.compile(r"<style[^>]*>(.*?)</style>", re.I | re.S)
INLINE_STYLE_RE = re.compile(r'style\s*=\s*["\']([^"\']+)["\']', re.I)


class Scan(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title = 0
        self.h1 = 0
        self.meta_desc = False
        self.json_ld = False
        self.imgs = []  # list of dicts
        self.texts = []
        self.in_title = False
        self.in_script = False
        self.script_type = ""
        self.skip_text = False

    def handle_starttag(self, tag, attrs):
        ad = {k.lower(): (v or "") for k, v in attrs}
        t = tag.lower()
        if t == "title":
            self.in_title = True
            self.title += 1
        elif t == "h1":
            self.h1 += 1
        elif t == "meta":
            name = ad.get("name", "").lower()
            prop = ad.get("property", "").lower()
            if name == "description" or prop == "og:description":
                if ad.get("content", "").strip():
                    self.meta_desc = True
        elif t == "script":
            self.in_script = True
            self.script_type = ad.get("type", "").lower()
            if "ld+json" in self.script_type:
                self.json_ld = True
        elif t == "img":
            self.imgs.append({
                "alt": None if "alt" not in ad else ad.get("alt", ""),
                "width": ad.get("width"),
                "height": ad.get("height"),
                "style": ad.get("style", ""),
                "fetchpriority": ad.get("fetchpriority", "").lower(),
                "src": ad.get("src", "")[:80],
            })
        elif t in ("style", "script"):
            self.skip_text = True

    def handle_endtag(self, tag):
        t = tag.lower()
        if t == "title":
            self.in_title = False
        elif t == "script":
            self.in_script = False
            self.script_type = ""
            self.skip_text = False
        elif t == "style":
            self.skip_text = False

    def handle_data(self, data):
        if self.skip_text and not (self.in_script and "ld+json" in self.script_type):
            return
        if self.in_script and "ld+json" in self.script_type:
            if data.strip():
                self.json_ld = True
            return
        text = data.strip()
        if text:
            self.texts.append(text)


def loose_values_where_tokens(html):
    """Se o arquivo define var(--…), reporte hex/px soltos em style= e <style>."""
    if not VAR_RE.search(html):
        return []
    chunks = []
    for m in STYLE_BLOCK_RE.finditer(html):
        chunks.append(m.group(1))
    for m in INLINE_STYLE_RE.finditer(html):
        chunks.append(m.group(1))
    # ignore declarations that are themselves var()
    findings = []
    # ignore custom property definitions (--nome: …) — só valores de uso importam
    custom_def = re.compile(r"--[\w-]+\s*:[^;{}]+;?")
    for chunk in chunks:
        stripped = VAR_RE.sub("", chunk)
        stripped = custom_def.sub("", stripped)
        for hx in HEX_RE.findall(stripped):
            findings.append(f"valor de cor solto onde há token: {hx}")
        for px in PX_RE.findall(stripped):
            findings.append(f"valor de espaçamento/tamanho solto onde há token: {px}")
    # dedupe preserving order
    seen = set()
    out = []
    for f in findings:
        if f not in seen:
            seen.add(f)
            out.append(f)
    return out


def review(path):
    raw = Path(path).read_text(encoding="utf-8")
    scan = Scan()
    scan.feed(raw)
    scan.close()
    body_text = "\n".join(scan.texts)
    findings = []

    if PLACEHOLDER_RE.search(body_text) or PLACEHOLDER_RE.search(raw):
        findings.append("Lorem ipsum ou placeholder de texto detectado")

    markers = MARKER_RE.findall(body_text)
    # ignore markdown-ish short codes that are HTML entities already expanded
    markers = [m for m in markers if not m.lower().startswith("[CDATA".lower())]
    if markers:
        sample = ", ".join(markers[:5])
        extra = f" (+{len(markers) - 5})" if len(markers) > 5 else ""
        findings.append(f"marcador [ainda presente]: {sample}{extra}")

    if scan.title < 1:
        findings.append("falta <title>")
    if not scan.meta_desc:
        findings.append("falta meta description")
    if scan.h1 == 0:
        findings.append("falta <h1>")
    elif scan.h1 > 1:
        findings.append(f"h1 não único ({scan.h1} ocorrências)")
    if not scan.json_ld:
        findings.append("ausência de JSON-LD")

    for i, img in enumerate(scan.imgs):
        n = i + 1
        if img["alt"] is None:
            findings.append(f"<img> #{n} sem atributo alt")
        elif img["alt"].strip() == "" and i == 0:
            # empty alt may be decorative; still note on first if empty and no role
            pass
        has_wh = bool(img["width"] and img["height"])
        has_ar = "aspect-ratio" in (img["style"] or "").lower()
        # also check class-less: look for width/height in style
        if not has_wh and not has_ar:
            findings.append(f"<img> #{n} sem width/height nem aspect-ratio")
        if i == 0 and img["fetchpriority"] != "high":
            findings.append("primeira <img> sem fetchpriority=high")

    findings.extend(loose_values_where_tokens(raw))
    return findings


def main(args):
    if len(args) != 1:
        print(__doc__.strip())
        print("Achados: 0")
        return 0
    path = args[0]
    if not Path(path).is_file():
        print(f"arquivo não encontrado: {path}")
        print("Achados: 0")
        return 0
    findings = review(path)
    if not findings:
        print("nenhum achado determinístico")
    else:
        for f in findings:
            print(f"- {f}")
    print(f"Achados: {len(findings)}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
