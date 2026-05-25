// Double-click anywhere on stage → request fullscreen.
// Secret exit gesture: click top-left corner, then bottom-right corner within 2s → return to form.

export function attachFullscreen(stageEl, onExit) {
  const onDblClick = () => {
    const el = document.documentElement;
    if (!document.fullscreenElement) {
      (el.requestFullscreen?.() || el.webkitRequestFullscreen?.())?.catch?.(() => {});
    } else {
      (document.exitFullscreen?.() || document.webkitExitFullscreen?.())?.catch?.(() => {});
    }
  };
  stageEl.addEventListener('dblclick', onDblClick);

  let cornerArmed = 0; // timestamp when top-left was clicked
  const CORNER_PX = 60;
  const WINDOW_MS = 2000;
  const onClick = (e) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const inTopLeft = e.clientX <= CORNER_PX && e.clientY <= CORNER_PX;
    const inBottomRight = e.clientX >= w - CORNER_PX && e.clientY >= h - CORNER_PX;
    const now = Date.now();
    if (inTopLeft) {
      cornerArmed = now;
    } else if (inBottomRight && cornerArmed && now - cornerArmed < WINDOW_MS) {
      cornerArmed = 0;
      onExit?.();
    }
  };
  stageEl.addEventListener('click', onClick, true);

  return () => {
    stageEl.removeEventListener('dblclick', onDblClick);
    stageEl.removeEventListener('click', onClick, true);
  };
}
