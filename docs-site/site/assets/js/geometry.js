// Geometria do mapa de metrô: grade (col, row) para pixels e trilhos com cantos arredondados.
import { BYPASS_ROW } from './data.js';

// Frações de coluna: quanto o trilho anda reto antes de virar e quanto dura a diagonal.
const STRAIGHT_BEFORE_TURN = 0.25;
const DIAGONAL_SPAN = 0.5;
const PIXEL_PRECISION = 10;

export const LAYOUTS = Object.freeze({
  horizontal: { isVertical: false, colSize: 100, rowSize: 76, padding: 60, cornerRadius: 14 },
  vertical: { isVertical: true, colSize: 56, rowSize: 38, padding: 30, cornerRadius: 10 },
});

export function project(point, layout) {
  const along = layout.padding + point.col * layout.colSize;
  const across = layout.padding + point.row * layout.rowSize;
  return layout.isVertical ? { x: across, y: along } : { x: along, y: across };
}

export function mapSize(stations, layout) {
  const lastCol = Math.max(...stations.map((station) => station.col));
  const along = layout.padding * 2 + lastCol * layout.colSize;
  const across = layout.padding * 2 + BYPASS_ROW * layout.rowSize;
  return layout.isVertical ? { width: across, height: along } : { width: along, height: across };
}

const gridPoint = (col, row) => ({ col, row });

function isRowClear(row, startCol, endCol, stations) {
  return !stations.some(
    (station) => station.row === row && station.col > startCol && station.col < endCol,
  );
}

function changeRow(from, to, stations) {
  const turnEarlyAt = from.col + STRAIGHT_BEFORE_TURN;
  const early = [gridPoint(turnEarlyAt, from.row), gridPoint(turnEarlyAt + DIAGONAL_SPAN, to.row)];
  if (isRowClear(to.row, early[1].col, to.col, stations)) return early;

  const turnLateAt = to.col - STRAIGHT_BEFORE_TURN - DIAGONAL_SPAN;
  return [gridPoint(turnLateAt, from.row), gridPoint(to.col - STRAIGHT_BEFORE_TURN, to.row)];
}

function bypass(from, to) {
  const leaveAt = from.col + STRAIGHT_BEFORE_TURN;
  const returnAt = to.col - STRAIGHT_BEFORE_TURN;
  return [
    gridPoint(leaveAt, from.row),
    gridPoint(leaveAt + DIAGONAL_SPAN, BYPASS_ROW),
    gridPoint(returnAt - DIAGONAL_SPAN, BYPASS_ROW),
    gridPoint(returnAt, to.row),
  ];
}

// Estilo metrô: sai reto, muda de trilho em diagonal e chega reto.
// No mesmo trilho, desvia por baixo quando passaria por cima de outra estação.
export function connectorPoints(from, to, stations) {
  const start = gridPoint(from.col, from.row);
  const end = gridPoint(to.col, to.row);
  if (from.row !== to.row) return [start, ...changeRow(from, to, stations), end];
  if (isRowClear(from.row, from.col, to.col, stations)) return [start, end];
  return [start, ...bypass(from, to), end];
}

export function routeConnectors(route, stationsById, stations) {
  return route.slice(1).map((stationId, index) => {
    const from = stationsById.get(route[index]);
    const to = stationsById.get(stationId);
    return { from, to, points: connectorPoints(from, to, stations) };
  });
}

const distance = (first, second) => Math.hypot(second.x - first.x, second.y - first.y);
const round = (value) => Math.round(value * PIXEL_PRECISION) / PIXEL_PRECISION;
const formatPoint = (point) => `${round(point.x)} ${round(point.y)}`;

function moveTowards(origin, target, length) {
  const ratio = length / distance(origin, target);
  return {
    x: origin.x + (target.x - origin.x) * ratio,
    y: origin.y + (target.y - origin.y) * ratio,
  };
}

function cornerCommands(previous, corner, next, radius) {
  const safeRadius = Math.min(radius, distance(previous, corner) / 2, distance(corner, next) / 2);
  const entry = moveTowards(corner, previous, safeRadius);
  const exit = moveTowards(corner, next, safeRadius);
  return [`L ${formatPoint(entry)}`, `Q ${formatPoint(corner)} ${formatPoint(exit)}`];
}

export function roundedPath(points, radius) {
  const corners = points
    .slice(1, -1)
    .flatMap((corner, index) => cornerCommands(points[index], corner, points[index + 2], radius));
  return [`M ${formatPoint(points[0])}`, ...corners, `L ${formatPoint(points.at(-1))}`].join(' ');
}
