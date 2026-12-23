// The CAD renderer arranges 36 poses in reading order. Both sites ship a local copy.
export function caseMotion(image: HTMLImageElement, closed: string, opened: string) {
  const last = 35;
  let frame = image.getAttribute('src') === opened ? last : 0;
  let request = 0;
  let sheet: HTMLImageElement | undefined;
  let layer: HTMLCanvasElement | undefined;

  return async (open: boolean) => {
    const target = open ? last : 0;
    const id = ++request;
    const finish = () => {
      if (id !== request) return;
      layer?.remove();
      layer = undefined;
      image.style.removeProperty('opacity');
      frame = target;
    };
    const destination = open ? opened : closed;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!reduced || reduced.matches || !image.decode || frame === target) {
      image.src = destination;
      finish();
      return;
    }

    // Leave the current pose in place until the sheet is ready, even on a slow connection.
    if (!sheet) {
      sheet = new Image();
      sheet.src = 'design/case-motion.webp';
    }
    const poses = sheet;
    const timeout = window.setTimeout(() => {
      if (id !== request) return;
      image.src = destination;
      finish();
      ++request;
    }, 1200);
    try {
      await poses.decode();
      clearTimeout(timeout);
      if (id !== request) return;
      if (poses.naturalWidth !== 4032 || poses.naturalHeight !== 3024) throw Error('Invalid pose sheet');
      const canvas = layer ?? document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) throw Error('Canvas unavailable');
      if (!layer) {
        layer = canvas;
        canvas.width = 672;
        canvas.height = 504;
        canvas.setAttribute('aria-hidden', 'true');
        image.after(canvas);
      }
      const start = frame;
      const direction = Math.sign(target - start);
      const time = performance.now();
      const draw = (now: number) => {
        if (id !== request) return;
        const steps = Math.round(Math.max(0, now - time) / 32);
        frame = start + direction * Math.min(steps, Math.abs(target - start));
        ctx.clearRect(0, 0, 672, 504);
        ctx.drawImage(poses, frame % 6 * 672, Math.floor(frame / 6) * 504, 672, 504, 0, 0, 672, 504);
        if (frame === target || reduced.matches) {
          image.decode().then(finish, finish);
        } else {
          requestAnimationFrame(draw);
        }
      };
      image.style.opacity = '0';
      image.src = destination;
      draw(time);
    } catch {
      clearTimeout(timeout);
      if (id !== request) return;
      sheet = undefined;
      image.src = destination;
      finish();
    }
  };
}
