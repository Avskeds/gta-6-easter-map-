"use strict";

function groupAtlasPoints(rows, step) {
  const groups = [];
  const cells = new Map();
  const membership = new Map();
  const distanceLimit = step * step;
  const ordered = [...rows].sort((a, b) => a.x - b.x || a.y - b.y || a.id.localeCompare(b.id));

  // Keep the first point in each group as its anchor. Group centers stay
  // separated by the hit diameter even when many adjacent points form a chain.
  for (const row of ordered) {
    const cellX = Math.floor(row.x / step);
    const cellY = Math.floor(row.y / step);
    let closest = null;
    let closestDistance = distanceLimit;

    for (let x = cellX - 1; x <= cellX + 1; x++) {
      for (let y = cellY - 1; y <= cellY + 1; y++) {
        const neighbors = cells.get(x + "," + y) || [];
        for (const group of neighbors) {
          const distance = (group.x - row.x) ** 2 + (group.y - row.y) ** 2;
          if (distance <= distanceLimit && (!closest || distance < closestDistance)) {
            closest = group;
            closestDistance = distance;
          }
        }
      }
    }

    if (!closest) {
      closest = { rows: [], x: row.x, y: row.y };
      const key = cellX + "," + cellY;
      if (!cells.has(key)) cells.set(key, []);
      cells.get(key).push(closest);
      groups.push(closest);
    }
    membership.set(row, closest);
  }

  for (const row of rows) membership.get(row).rows.push(row);
  return groups;
}
