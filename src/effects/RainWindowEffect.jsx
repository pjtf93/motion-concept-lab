import { useCallback, useRef } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

const DROP_COUNT = 220;

function createDrop(width, height, offset = 0) {
  return {
    x: Math.random() * width,
    y: Math.random() * height - offset,
    speed: 220 + Math.random() * 520,
    length: 14 + Math.random() * 38,
    drift: -0.2 + Math.random() * 0.4,
    alpha: 0.12 + Math.random() * 0.42,
  };
}

export default function RainWindowEffect() {
  const stateRef = useRef({
    width: 0,
    height: 0,
    drops: [],
  });

  const draw = useCallback(({ ctx, width, height, time, delta }) => {
    const state = stateRef.current;

    if (!state.drops.length || state.width !== width || state.height !== height) {
      state.width = width;
      state.height = height;
      state.drops = Array.from({ length: DROP_COUNT }, () => createDrop(width, height, height));
    }

    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, "#0e1426");
    sky.addColorStop(0.55, "#171733");
    sky.addColorStop(1, "#1c1027");

    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    const cityLights = [
      { x: 0.18, y: 0.78, r: 0.26, color: "rgba(255, 174, 102, 0.28)" },
      { x: 0.56, y: 0.8, r: 0.34, color: "rgba(84, 176, 255, 0.22)" },
      { x: 0.82, y: 0.74, r: 0.2, color: "rgba(255, 84, 204, 0.2)" },
    ];

    for (const light of cityLights) {
      const lx = width * light.x + Math.sin(time * 0.7 + light.x * 8) * 18;
      const ly = height * light.y;
      const radius = Math.min(width, height) * light.r;

      const glow = ctx.createRadialGradient(lx, ly, 0, lx, ly, radius);
      glow.addColorStop(0, light.color);
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(lx, ly, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "rgba(212, 230, 255, 0.35)";
    ctx.lineCap = "round";

    for (const drop of state.drops) {
      drop.y += drop.speed * delta;
      drop.x += drop.drift * delta * 60;

      if (drop.y - drop.length > height) {
        Object.assign(drop, createDrop(width, height, 120));
        drop.y = -drop.length;
      }

      if (drop.x < -20) drop.x = width + 20;
      if (drop.x > width + 20) drop.x = -20;

      ctx.globalAlpha = drop.alpha;
      ctx.lineWidth = 1 + drop.length * 0.018;
      ctx.beginPath();
      ctx.moveTo(drop.x, drop.y - drop.length);
      ctx.lineTo(drop.x + drop.drift * 4, drop.y);
      ctx.stroke();
    }

    ctx.globalAlpha = 1;

    const fog = ctx.createLinearGradient(0, 0, 0, height);
    fog.addColorStop(0, "rgba(11, 18, 31, 0.06)");
    fog.addColorStop(1, "rgba(2, 4, 9, 0.5)");

    ctx.fillStyle = fog;
    ctx.fillRect(0, 0, width, height);
  }, []);

  const canvasRef = useRafCanvas({ draw, fps: 30 });

  return <canvas className="effect-canvas effect-canvas--rain" ref={canvasRef} />;
}
