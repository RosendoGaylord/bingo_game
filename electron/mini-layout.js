'use strict';

// Shared global UI zoom (see window-layout.js) — lifts the Mini's "look like 100%" cap so the
const { UI_ZOOM } = require('./window-layout');

const BASE_WIDTH = 290;
// 228 (was 291): the Mini config view got shorter - removed the Bank/IP/Quota
// label row, FAST moved to the footer, slimmer status bar + tighter footer floor.
// QR + BookedCard overlays are absolute/inset:0 so they re-fit the new height
// (BookedCard is overflow:hidden - verify its bottom row isn't clipped).
const BASE_HEIGHT = 228;
function miniBaseHeight(_fastMode) { return BASE_HEIGHT; }
const GAP = 6;
const MARGIN = 16;
const MIN_SCALE = 0.25;

function miniMetrics(area, scaleFactor = 1, baseHeight = BASE_HEIGHT) {
  const columns = 4;
  const rows = 2;
  const sf = Number.isFinite(scaleFactor) && scaleFactor > 1 ? scaleFactor : 1;
  const h = Number(baseHeight) > 0 ? Number(baseHeight) : BASE_HEIGHT;
  const availableScale = Math.min(UI_ZOOM / sf,
    ((area.width - MARGIN) / columns - GAP) / BASE_WIDTH,
    ((area.height - MARGIN) / rows - GAP) / h);
  const scale = Math.max(MIN_SCALE, Math.floor(availableScale * 100 + 1e-8) / 100);
  return { scale, width: Math.ceil(BASE_WIDTH * scale), height: Math.ceil(h * scale) };
}

function fitMiniBounds(bounds, area) {
  const width = Math.min(bounds.width, area.width);
  const height = Math.min(bounds.height, area.height);
  return { width, height,
    x: Math.min(Math.max(bounds.x, area.x), area.x + area.width - width),
    y: Math.min(Math.max(bounds.y, area.y), area.y + area.height - height) };
}

const CELL_SLOP = 4;
function cellFree(cx, cy, width, height, taken, gap = GAP) {
  return !taken.some((b) =>
    cx + CELL_SLOP < b.x + b.width + gap && cx + width + gap > b.x + CELL_SLOP &&
    cy + CELL_SLOP < b.y + b.height + gap && cy + height + gap > b.y + CELL_SLOP);
}

module.exports = { BASE_WIDTH, BASE_HEIGHT, miniBaseHeight, miniMetrics, fitMiniBounds, cellFree };
