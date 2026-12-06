"use strict";

function createAtlasViewport({svg, mapPanel, mobile, points, requestMap}) {
  const fullSize = 1000;
  const minSize = 32;
  const edgeRoom = 20;
  const defaultFrame = {width: fullSize, height: fullSize, x: fullSize / 2, y: fullSize / 2};
  const view = {x: 0, y: 0, size: fullSize, width: fullSize, height: fullSize};
  const rows = points.filter(({x, y}) => Number.isFinite(x) && Number.isFinite(y));
  const bounds = rows.length ? {
    minX: Math.min(...rows.map(row => row.x)),
    maxX: Math.max(...rows.map(row => row.x)),
    minY: Math.min(...rows.map(row => row.y)),
    maxY: Math.max(...rows.map(row => row.y))
  } : null;
  let frame = defaultFrame;

  function clampSize(size) {
    return Math.max(minSize, Math.min(fullSize, size));
  }

  function measureFrame(width, height) {
    if (!mobile.matches || width >= height || !bounds) return defaultFrame;

    // Geo coordinates stay uniform in both directions. The fit is calculated
    // inside the marker's tap-target inset, including outlying offshore points.
    const inset = 21;
    const unitsPerPixel = Math.max(
      (bounds.maxX - bounds.minX) / Math.max(1, width - 2 * inset),
      (bounds.maxY - bounds.minY) / Math.max(1, height - 2 * inset)
    );
    if (!Number.isFinite(unitsPerPixel) || unitsPerPixel <= 0) return defaultFrame;
    return {
      width: width * unitsPerPixel,
      height: height * unitsPerPixel,
      x: (bounds.minX + bounds.maxX) / 2,
      y: (bounds.minY + bounds.maxY) / 2
    };
  }

  function clampOrigin(origin, extent) {
    if (extent >= fullSize) {
      if (frame === defaultFrame) return 0;
      return Math.min(edgeRoom, Math.max(fullSize - edgeRoom - extent, origin));
    }
    return Math.min(fullSize + edgeRoom - extent, Math.max(-edgeRoom, origin));
  }

  function setMap(x, y, size) {
    view.size = clampSize(size);
    const scale = view.size / fullSize;
    view.width = frame.width * scale;
    view.height = frame.height * scale;
    view.x = clampOrigin(x, view.width);
    view.y = clampOrigin(y, view.height);
    svg.setAttribute("viewBox", [view.x, view.y, view.width, view.height].join(" "));
    requestMap();
  }

  function centerMap(x, y, size = view.size) {
    const scale = clampSize(size) / fullSize;
    setMap(x - frame.width * scale / 2, y - frame.height * scale / 2, size);
  }

  function resetMap() {
    centerMap(frame.x, frame.y, fullSize);
  }

  function fitMap({minX, maxX, minY, maxY}) {
    const padding = 75;
    const size = Math.max(
      170,
      (maxX - minX + padding) * fullSize / frame.width,
      (maxY - minY + padding) * fullSize / frame.height
    );
    centerMap((minX + maxX) / 2, (minY + maxY) / 2, size);
  }

  function zoomAt(multiplier, x = view.x + view.width / 2, y = view.y + view.height / 2) {
    const size = clampSize(view.size * multiplier);
    const ratio = size / view.size;
    setMap(x - (x - view.x) * ratio, y - (y - view.y) * ratio, size);
  }

  function resizeMap() {
    const width = mapPanel.clientWidth;
    const height = mapPanel.clientHeight;
    if (!width || !height) return;

    const next = measureFrame(width, height);
    if (next.width === frame.width && next.height === frame.height) {
      requestMap();
      return;
    }
    const centerX = view.x + view.width / 2;
    const centerY = view.y + view.height / 2;
    frame = next;

    if (view.size === fullSize) resetMap();
    else centerMap(centerX, centerY);
  }

  return {view, setMap, centerMap, resetMap, fitMap, zoomAt, resizeMap};
}
