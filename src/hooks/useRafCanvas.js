import { useEffect, useRef } from "react";

export default function useRafCanvas({ draw, fps = 30, trackPointer = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return undefined;
    }

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) {
      return undefined;
    }

    const pointer = {
      x: 0.5,
      y: 0.5,
      inside: false,
      down: false,
    };

    let isPageVisible = !document.hidden;
    let isCanvasVisible = true;
    let dpr = 1;
    let width = 0;
    let height = 0;

    let animationFrame = 0;
    let lastFrameTime = 0;
    const frameInterval = 1000 / fps;
    const startTime = performance.now();

    const resizeCanvas = () => {
      width = Math.max(1, Math.floor(canvas.clientWidth));
      height = Math.max(1, Math.floor(canvas.clientHeight));

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const updatePointer = (event) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) {
        return;
      }

      pointer.x = (event.clientX - rect.left) / rect.width;
      pointer.y = (event.clientY - rect.top) / rect.height;
    };

    const handlePointerEnter = (event) => {
      pointer.inside = true;
      updatePointer(event);
    };

    const handlePointerMove = (event) => {
      updatePointer(event);
    };

    const handlePointerLeave = () => {
      pointer.inside = false;
    };

    const handlePointerDown = (event) => {
      pointer.down = true;
      updatePointer(event);
    };

    const handlePointerUp = () => {
      pointer.down = false;
    };

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === canvas) {
            isCanvasVisible = entry.isIntersecting;
          }
        }
      },
      { threshold: 0 }
    );

    resizeCanvas();
    observer.observe(canvas);

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", resizeCanvas);

    if (trackPointer) {
      canvas.addEventListener("pointerenter", handlePointerEnter);
      canvas.addEventListener("pointermove", handlePointerMove);
      canvas.addEventListener("pointerleave", handlePointerLeave);
      canvas.addEventListener("pointerdown", handlePointerDown);
      window.addEventListener("pointerup", handlePointerUp);
    }

    const render = (timestamp) => {
      if (!isPageVisible || !isCanvasVisible) {
        animationFrame = requestAnimationFrame(render);
        return;
      }

      if (timestamp - lastFrameTime < frameInterval) {
        animationFrame = requestAnimationFrame(render);
        return;
      }

      const elapsed = (timestamp - startTime) / 1000;
      const delta = lastFrameTime === 0 ? frameInterval / 1000 : (timestamp - lastFrameTime) / 1000;
      lastFrameTime = timestamp;

      draw({
        ctx: context,
        width,
        height,
        time: elapsed,
        delta,
        dpr,
        pointer,
      });

      animationFrame = requestAnimationFrame(render);
    };

    animationFrame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();

      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", resizeCanvas);

      if (trackPointer) {
        canvas.removeEventListener("pointerenter", handlePointerEnter);
        canvas.removeEventListener("pointermove", handlePointerMove);
        canvas.removeEventListener("pointerleave", handlePointerLeave);
        canvas.removeEventListener("pointerdown", handlePointerDown);
        window.removeEventListener("pointerup", handlePointerUp);
      }
    };
  }, [draw, fps, trackPointer]);

  return canvasRef;
}
