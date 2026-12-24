/**
 * Local station & train catalog service for Bingo Game v7.0.2 (reconstructed shell).
 * Reads preserved static datasets from data/stations.json and data/trains.json.
 */

const fs = require('fs');
const path = require('path');

function parseTrainEntry(entry) {
  if (typeof entry !== 'string') return null;
  const sep = entry.indexOf(' - ');
  if (sep === -1) {
    return { number: entry.trim(), name: '', label: entry.trim() };
  }
  const number = entry.slice(0, sep).trim();
  const name = entry.slice(sep + 3).trim();
  return { number, name, label: entry };
}

function createCatalog(baseDir) {
  const rootDir = baseDir || path.resolve(__dirname, '..', '..');
  let stationsCache = null;
  let trainsCache = null;

  function getStations() {
    if (stationsCache) return stationsCache;
    const filePath = path.join(rootDir, 'data', 'stations.json');
    if (!fs.existsSync(filePath)) {
      stationsCache = [];
      return stationsCache;
    }
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    stationsCache = Array.isArray(parsed) ? parsed : [];
    return stationsCache;
  }

  function getTrains() {
    if (trainsCache) return trainsCache;
    const filePath = path.join(rootDir, 'data', 'trains.json');
    if (!fs.existsSync(filePath)) {
      trainsCache = [];
      return trainsCache;
    }
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    trainsCache = Array.isArray(parsed)
      ? parsed.map(parseTrainEntry).filter(Boolean)
      : [];
    return trainsCache;
  }

  function catalogSearchTrains(query) {
    const q = String(query || '').trim().toLowerCase();
    const trains = getTrains();
    if (!q) return trains.slice(0, 50);
    const matches = [];
    for (const train of trains) {
      if (
        train.number.toLowerCase().includes(q) ||
        train.name.toLowerCase().includes(q)
      ) {
        matches.push(train);
        if (matches.length >= 50) break;
      }
    }
    return matches;
  }

  function getTrainByNumber(trainNumber) {
    const num = String(trainNumber || '').trim();
    if (!num) return { ok: false, error: 'Train number is required' };
    const found = getTrains().find((t) => t.number === num);
    if (!found) {
      return { ok: false, error: `Train ${num} not found in local catalog` };
    }
    return { ok: true, train: found };
  }

  function searchStations(query) {
    const q = String(query || '').trim().toLowerCase();
    const stations = getStations();
    if (!q) return stations.slice(0, 50);
    const matches = [];
    for (const st of stations) {
      if (
        String(st.code || '').toLowerCase().includes(q) ||
        String(st.name || '').toLowerCase().includes(q)
      ) {
        matches.push(st);
        if (matches.length >= 50) break;
      }
    }
    return matches;
  }

  return {
    getStations,
    getTrains,
    catalogSearchTrains,
    getTrainByNumber,
    searchStations,
  };
}

module.exports = {
  createCatalog,
  parseTrainEntry,
};
