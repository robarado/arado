// Conta sinais de "cara de IA" na página aberta. Rode no console do navegador,
// no evaluate do navegador do agente ou via Playwright (page.evaluate).
// Devolve números, não veredito: compare com os limites em references/auditoria-de-sinais.md.
(() => {
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none";
  };
  const all = [...document.querySelectorAll("body *")].filter(visible);
  const px = (v) => Number.parseFloat(v) || 0;
  const ownText = (el) =>
    [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join("").trim();
  const inCode = (el) => el.closest("pre, code, kbd, samp");

  // Rótulo pequeno com espaçamento largo, em qualquer caixa: trocar para minúsculas não tira o eyebrow.
  const eyebrows = all.filter((el) => {
    const s = getComputedStyle(el);
    return ownText(el) && px(s.fontSize) <= 14 && px(s.letterSpacing) >= 0.05 * px(s.fontSize);
  });
  const monoLabels = all.filter((el) => {
    const s = getComputedStyle(el);
    return ownText(el) && !inCode(el) && /mono|courier|consol/i.test(s.fontFamily) && px(s.fontSize) <= 14;
  });
  const controls = all.filter((el) => el.matches("button, a, [role=button], [role=tab], input[type=button], summary"));
  const pills = controls.filter((el) => {
    const s = getComputedStyle(el);
    const h = el.getBoundingClientRect().height;
    const hasShape = s.borderStyle !== "none" || s.backgroundColor !== "rgba(0, 0, 0, 0)";
    return hasShape && px(s.borderTopLeftRadius) >= h / 2 - 1;
  });
  const accentEdges = all.filter((el) => {
    const s = getComputedStyle(el);
    const side = (a) => px(s[`border${a}Width`]);
    const thick = Math.max(side("Top"), side("Left"));
    const thin = Math.min(side("Right"), side("Bottom"));
    return thick >= 3 && thick >= thin * 3 && el.getBoundingClientRect().width > 120;
  });
  const skeletonBars = all.filter((el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return !el.textContent.trim() && !el.children.length && r.height >= 3 && r.height <= 14 && r.width >= 40 &&
      s.backgroundColor !== "rgba(0, 0, 0, 0)" && px(s.borderTopLeftRadius) >= r.height / 2 - 1;
  });
  const pseudo = (el, part) => getComputedStyle(el, part);
  const numbered = all.filter(
    (el) => /^0\d\.?$/.test(ownText(el)) || /counter\(/.test(pseudo(el, "::before").content),
  );
  // Ícone em círculo desenhado por CSS ao lado de link ou resumo ("Ver ⊙›").
  const circledIcons = controls.filter((el) =>
    ["::before", "::after"].some((part) => {
      const s = pseudo(el, part);
      return s.content !== "none" && px(s.borderTopWidth) > 0 && s.borderTopLeftRadius === "50%";
    }),
  );
  // Informação com cara de botão: caixa com borda e altura de controle, mas que não é clicável.
  const lookalikes = all.filter((el) => {
    if (el.closest("button, a, summary, label, [role=button], [role=tab], input, select, textarea")) return false;
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return ownText(el) && /inline/.test(s.display) && px(s.borderTopWidth) >= 1 && px(s.borderLeftWidth) >= 1 &&
      r.height >= 24 && r.height <= 56 && r.width <= 320;
  });
  const dashed = all.filter((el) => getComputedStyle(el).borderTopStyle === "dashed");
  const shadowed = all.filter((el) => getComputedStyle(el).boxShadow !== "none");
  const radii = new Set(all.map((el) => getComputedStyle(el).borderTopLeftRadius).filter((r) => r !== "0px"));

  const labelCount = {};
  for (const el of controls) {
    const t = (el.innerText || el.getAttribute("aria-label") || "").trim().split("\n")[0];
    if (t) labelCount[t] = (labelCount[t] || 0) + 1;
  }
  const atLeast4 = (counts) => Object.entries(counts).filter(([, n]) => n >= 4).sort((a, b) => b[1] - a[1]);
  const repeatedLabels = atLeast4(labelCount);
  // Mesmo rótulo genérico com sufixo ("Ver completo: Regras", "Ver completo: Teste"): conta o trecho antes do ":".
  const prefixCount = {};
  // Só texto visível: aria-label com prefixo ("Abrir ficha: dev-design") é nome para leitor de tela, não vício.
  for (const el of controls) {
    const [head, rest] = (el.innerText || "").trim().split("\n")[0].split(":");
    if (rest !== undefined && head.trim()) prefixCount[head.trim()] = (prefixCount[head.trim()] || 0) + 1;
  }
  const repeatedPrefixes = atLeast4(prefixCount);
  const emDashes = (document.body.innerText.match(/—/g) || []).length;

  return {
    rotulosEspacados: eyebrows.length,
    rotulosMonoForaDeCodigo: monoLabels.length,
    controles: controls.length,
    controlesPilula: pills.length,
    pctPilula: controls.length ? Math.round((pills.length / controls.length) * 100) : 0,
    bordaDeAcentoTopoOuEsquerda: accentEdges.length,
    barrasEsqueletoFalsas: skeletonBars.length,
    numeracao0X: numbered.length,
    iconesEmCirculo: circledIcons.length,
    informacaoComCaraDeBotao: lookalikes.length,
    bordasTracejadas: dashed.length,
    elementosComSombra: shadowed.length,
    raiosDistintos: [...radii],
    rotulosRepetidos4xOuMais: repeatedLabels,
    prefixoGenericoRepetido4xOuMais: repeatedPrefixes,
    travessoes: emDashes,
  };
})();
