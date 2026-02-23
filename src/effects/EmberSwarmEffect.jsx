import { useCallback, useRef } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

const EMBER_COUNT = 180;

function createEmber(width, height) {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: -0.4 + Math.random() * 0.8,
    vy: -0.6 - Math.random() * 1.6,
    life: 0.4 + Math.random() * 1.2,
    size: 1 + Math.random() * 2.8,
    heat: Math.random(),
    phase: Math.random() * Math.PI * 2,
  };
}

export default function EmberSwarmEffect() {
  const stateRef = useRef({
    width: 0,
    height: 0,
    embers: [],
  });

  const draw = useCallback(({ ctx, width, height, time, delta, pointer }) => {
    const state = stateRef.current;

    if (!state.embers.length || state.width !== width || state.height !== height) {
      state.width = width;
      state.height = height;
      state.embers = Array.from({ length: EMBER_COUNT }, () => createEmber(width, height));
    }

    const fire = ctx.createLinearGradient(0, 0, 0, height);
    fire.addColorStop(0, "#11090a");
    fire.addColorStop(0.5, "#1a0d0a");
    fire.addColorStop(1, "#050202");
    ctx.fillStyle = fire;
    ctx.fillRect(0, 0, width, height);

    const hotX = pointer.inside ? pointer.x * width : width * (0.5 + Math.sin(time * 0.4) * 0.15);
    const hotY = pointer.inside ? pointer.y * height : height * 0.75;

    for (const ember of state.embers) {
      const dx = hotX - ember.x;
      const dy = hotY - ember.y;
      const dist = Math.hypot(dx, dy) + 1;
      const pull = Math.min(0.02, 24 / (dist * dist));

      ember.vx += dx * pull * delta * 18;
      ember.vy += dy * pull * delta * 18;

      ember.vx += Math.sin(time * 1.6 + ember.phase) * 0.008;
      ember.vy -= 0.008;

      ember.vx *= 0.98;
      ember.vy *= 0.985;

      ember.x += ember.vx * delta * 60;
      ember.y += ember.vy * delta * 60;
      ember.life -= delta * 0.18;

      if (ember.life <= 0 || ember.y < -20 || ember.x < -20 || ember.x > width + 20) {
        Object.assign(ember, createEmber(width, height));
        ember.y = height + Math.random() * 24;
      }
    }

    ctx.globalCompositeOperation = "lighter";

    for (const ember of state.embers) {
      const alpha = Math.max(0, Math.min(1, ember.life));
      const flicker = 0.6 + Math.sin(time * (4.2 + ember.heat * 3) + ember.phase) * 0.4;
      const radius = ember.size * (0.9 + flicker * 0.35);

      const glow = ctx.createRadialGradient(ember.x, ember.y, 0, ember.x, ember.y, radius * 9);
      glow.addColorStop(0, `rgba(255, 225, 165, ${alpha * 0.36})`);
      glow.addColorStop(1, "rgba(255, 120, 34, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(ember.x, ember.y, radius * 9, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(255, ${120 + ember.heat * 100}, ${40 + ember.heat * 40}, ${alpha})`;
      ctx.beginPath();
      ctx.arc(ember.x, ember.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalCompositeOperation = "source-over";

    const smoke = ctx.createLinearGradient(0, 0, 0, height);
    smoke.addColorStop(0, "rgba(17, 17, 22, 0.2)");
    smoke.addColorStop(1, "rgba(0, 0, 0, 0.42)");
    ctx.fillStyle = smoke;
    ctx.fillRect(0, 0, width, height);
  }, []);

  const canvasRef = useRafCanvas({
    draw,
    fps: 30,
    trackPointer: true,
  });

  return <canvas className="effect-canvas effect-canvas--ember" ref={canvasRef} />;
}
