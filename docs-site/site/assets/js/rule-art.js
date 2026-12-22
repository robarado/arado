// Ilustração de cada regra em SVG: só formas, as cores vêm do CSS (.art__*).
import { svg } from './dom.js';

const VIEW_BOX = '0 0 160 120';
const GRID = { columns: 5, rows: 3, size: 18, gap: 8, x: 19, y: 22, highlight: 7 };

const box = (x, y, width, height, className = 'art__line') =>
  svg('rect', { class: className, x, y, width, height, rx: 4 });

const line = (x1, y1, x2, y2) => svg('line', { class: 'art__line', x1, y1, x2, y2 });

// Docker: o projeto inteiro mora em caixas empilhadas.
function containers() {
  return [
    box(30, 74, 100, 24),
    box(30, 46, 100, 24),
    box(30, 18, 100, 24, 'art__accent'),
    ...[30, 58, 86].map((y) => box(40, y - 6, 12, 6, 'art__fill')),
  ];
}

// Código limpo: uma fonte só; a peça destacada é a única que existe uma vez.
function singleSource() {
  const { columns, rows, size, gap, x, y, highlight } = GRID;
  return Array.from({ length: columns * rows }, (_, index) =>
    box(
      x + (index % columns) * (size + gap),
      y + Math.floor(index / columns) * (size + gap),
      size,
      size,
      index === highlight ? 'art__accent' : 'art__line',
    ),
  );
}

// Memória do projeto: a árvore de arquivos que o agente lê antes de mexer.
function fileTree() {
  return [
    box(22, 14, 34, 18, 'art__accent'),
    line(39, 32, 39, 96),
    ...[50, 74, 96].flatMap((y) => [line(39, y, 60, y), box(62, y - 9, 70, 18)]),
  ];
}

// Mídia primeiro: a imagem grande vem antes do texto.
function mediaFirst() {
  return [
    box(18, 14, 124, 68, 'art__accent'),
    svg('polygon', { class: 'art__fill', points: '72 34 94 48 72 62' }),
    ...[18, 62, 106].map((x) => box(x, 90, 36, 16)),
  ];
}

const ART = { docker: containers, limpo: singleSource, memoria: fileTree, midia: mediaFirst };

export function ruleArt(ruleId) {
  return svg(
    'svg',
    { class: 'art', viewBox: VIEW_BOX, 'aria-hidden': 'true', focusable: 'false' },
    ART[ruleId]?.() ?? [],
  );
}
