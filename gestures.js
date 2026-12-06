function installAtlasGestures({svg, view, setMap, cursorPosition, zoomAt}) {
  const pointers = new Map();
  const dragThreshold = 6;
  const doubleTapInterval = 300;
  const doubleTapDistance = 25;
  const minSize = 32;
  const maxSize = 1000;
  const eventWindow = svg.ownerDocument.defaultView;
  let gesture;
  let moved = false;
  let swallowClick = false;
  let recentTap;
  let lastTouchZoom = -Infinity;

  function panFrom(point) {
    return {
      kind: "pan", point, originX: view.x, originY: view.y,
      size: view.size, unitsPerPixel: 1 / svg.getScreenCTM().a,
    };
  }

  function pinchGeometry() {
    const [a, b] = pointers.values();
    return {
      x: (a.x + b.x) / 2, y: (a.y + b.y) / 2,
      distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
    };
  }

  function capturePointers() {
    for (const id of pointers.keys()) {
      try { svg.setPointerCapture(id); } catch {}
    }
    moved = true;
    swallowClick = true;
    recentTap = undefined;
    svg.classList.add("dragging");
  }

  svg.addEventListener("pointerdown", event => {
    if (event.button !== 0 || pointers.size >= 2) return;
    if (pointers.size && (event.pointerType !== "touch" || pointers.values().next().value.type !== "touch")) return;
    const point = {
      x: event.clientX, y: event.clientY, type: event.pointerType,
      marker: Boolean(event.target.closest(".marker")), time: event.timeStamp,
    };
    pointers.set(event.pointerId, point);
    if (pointers.size === 1) {
      gesture = panFrom(point);
      moved = false;
      swallowClick = false;
      return;
    }
    const start = pinchGeometry();
    const anchor = cursorPosition(start.x, start.y);
    gesture = {
      kind: "pinch", start, anchor, size: view.size,
      originX: view.x, originY: view.y, unitsPerPixel: 1 / svg.getScreenCTM().a,
    };
    capturePointers();
  });

  eventWindow.addEventListener("pointermove", event => {
    const previous = pointers.get(event.pointerId);
    if (!previous) return;
    const point = {...previous, x: event.clientX, y: event.clientY};
    pointers.set(event.pointerId, point);
    if (gesture.kind === "pinch") {
      const current = pinchGeometry();
      const size = Math.max(minSize, Math.min(maxSize, gesture.size * gesture.start.distance / current.distance));
      const ratio = size / gesture.size;
      const offsetX = gesture.anchor.x - gesture.originX + (current.x - gesture.start.x) * gesture.unitsPerPixel;
      const offsetY = gesture.anchor.y - gesture.originY + (current.y - gesture.start.y) * gesture.unitsPerPixel;
      setMap(gesture.anchor.x - offsetX * ratio, gesture.anchor.y - offsetY * ratio, size);
      return;
    }
    const dx = point.x - gesture.point.x;
    const dy = point.y - gesture.point.y;
    if (!moved && Math.hypot(dx, dy) < dragThreshold) return;
    if (!moved) capturePointers();
    setMap(gesture.originX - dx * gesture.unitsPerPixel, gesture.originY - dy * gesture.unitsPerPixel, gesture.size);
  }, {passive: true});

  function finish(event) {
    const point = pointers.get(event.pointerId);
    if (!point) return;
    pointers.delete(event.pointerId);
    if (pointers.size) {
      gesture = panFrom(pointers.values().next().value);
      return;
    }
    gesture = undefined;
    svg.classList.remove("dragging");
    if (event.type !== "pointerup" || point.type !== "touch" || point.marker || moved) {
      recentTap = undefined;
      return;
    }
    const tap = {x: event.clientX, y: event.clientY, time: event.timeStamp};
    if (tap.time - point.time > doubleTapInterval || Math.hypot(tap.x - point.x, tap.y - point.y) >= dragThreshold) {
      recentTap = undefined;
      return;
    }
    if (recentTap && tap.time - recentTap.time <= doubleTapInterval &&
        Math.hypot(tap.x - recentTap.x, tap.y - recentTap.y) < doubleTapDistance) {
      const anchor = cursorPosition(tap.x, tap.y);
      zoomAt(.58, anchor.x, anchor.y);
      lastTouchZoom = tap.time;
      recentTap = undefined;
      swallowClick = true;
    } else {
      recentTap = tap;
    }
  }
  eventWindow.addEventListener("pointerup", finish);
  eventWindow.addEventListener("pointercancel", finish);

  svg.addEventListener("click", event => {
    if (!swallowClick || (!event.pointerType && event.detail === 0)) return;
    swallowClick = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);

  svg.addEventListener("dblclick", event => {
    if (event.target.closest(".marker") || event.timeStamp - lastTouchZoom <= doubleTapInterval) return;
    const anchor = cursorPosition(event.clientX, event.clientY);
    zoomAt(.58, anchor.x, anchor.y);
  });
}
