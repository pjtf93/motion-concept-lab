import { useCallback, useRef } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

const STAR_COUNT = 260;

function createStar() {
  return {
    x: -1 + Math.random() * 2,
    y: -1 + Math.random() * 2,
    z: 0.08 + Math.random() * 0.92,
  };
}

function resetStar(star) {
  star.x = -1 + Math.random() * 2;
  star.y = -1 + Math.random() * 2;
  star.z = 0.9 + Math.random() * 0.1;
}

export default function StarWarpEffect() {
  const stateRef = useRef({
    stars: [],
    cx: 0.5,
    cy: 0.5,
  });

  const draw = useCallback(({ ctx, width, height, time, delta, pointer }) => {
    const state = stateRef.current;

    if (!state.stars.length) {
      state.stars = Array.from({ length: STAR_COUNT }, () => createStar());
    }

    const targetCx = pointer.inside ? pointer.x : 0.5 + Math.sin(time * 0.3) * 0.04;
    const targetCy = pointer.inside ? pointer.y : 0.5 + Math.cos(time * 0.24) * 0.03;

    state.cx += (targetCx - state.cx) * 0.08;
    state.cy += (targetCy - state.cy) * 0.08;

    const cx = width * state.cx;
    const cy = height * state.cy;

    const background = ctx.createLinearGradient(0, 0, 0, height);
    background.addColorStop(0, "#020513");
    background.addColorStop(0.5, "#050b1f");
    background.addColorStop(1, "#01020a");

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);

    ctx.globalCompositeOperation = "lighter";

    const scale = Math.min(width, height) * 0.82;
    const baseSpeed = pointer.inside ? 0.88 : 0.46;

    for (const star of state.stars) {
      const oldZ = star.z;
      star.z -= baseSpeed * delta;

      if (star.z <= 0.02) {
        resetStar(star);
      }

      const px = cx + (star.x / oldZ) * scale;
      const py = cy + (star.y / oldZ) * scale;
      const x = cx + (star.x / star.z) * scale;
      const y = cy + (star.y / star.z) * scale;

      const alpha = Math.max(0, Math.min(1, 1 - star.z));
      const hue = 190 + alpha * 70;

      ctx.strokeStyle = `hsla(${hue}, 100%, 80%, ${alpha * 0.58})`;
      ctx.lineWidth = 0.8 + alpha * 1.8;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(x, y);
      ctx.stroke();

      ctx.fillStyle = `rgba(219, 242, 255, ${0.34 + alpha * 0.66})`;
      ctx.beginPath();
      ctx.arc(x, y, 0.5 + alpha * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalCompositeOperation = "source-over";

    const nebula = ctx.createRadialGradient(cx, cy, 0, cx, cy, width * 0.55);
    nebula.addColorStop(0, "rgba(88, 128, 255, 0.08)");
    nebula.addColorStop(1, "rgba(88, 128, 255, 0)");

    ctx.fillStyle = nebula;
    ctx.fillRect(0, 0, width, height);
  }, []);

  const canvasRef = useRafCanvas({
    draw,
    fps: 30,
    trackPointer: true,
  });

  return <canvas className="effect-canvas effect-canvas--warp" ref={canvasRef} />;
}
