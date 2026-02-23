import { useCallback, useRef } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

const DROPLET_COUNT = 46;

function createDroplets(width, height) {
  return Array.from({ length: DROPLET_COUNT }, (_, index) => {
    const angle = (index / DROPLET_COUNT) * Math.PI * 2;
    const radius = Math.min(width, height) * (0.14 + Math.random() * 0.28);

    return {
      x: width * 0.5 + Math.cos(angle) * radius,
      y: height * 0.5 + Math.sin(angle) * radius,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: 6 + Math.random() * 16,
      phase: Math.random() * Math.PI * 2,
      wobble: 0.4 + Math.random() * 1.4,
    };
  });
}

export default function FerrofluidEffect() {
  const stateRef = useRef({
    width: 0,
    height: 0,
    droplets: [],
  });

  const draw = useCallback(({ ctx, width, height, time, delta, pointer }) => {
    const state = stateRef.current;

    if (!state.droplets.length || state.width !== width || state.height !== height) {
      state.width = width;
      state.height = height;
      state.droplets = createDroplets(width, height);
    }

    const targetX = pointer.inside ? pointer.x * width : width * (0.5 + Math.sin(time * 0.33) * 0.12);
    const targetY = pointer.inside ? pointer.y * height : height * (0.52 + Math.cos(time * 0.37) * 0.08);

    const background = ctx.createLinearGradient(0, 0, 0, height);
    background.addColorStop(0, "#05070e");
    background.addColorStop(1, "#111524");
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);

    const droplets = state.droplets;
    const centerX = width * 0.5;
    const centerY = height * 0.5;

    for (const droplet of droplets) {
      const toTargetX = targetX - droplet.x;
      const toTargetY = targetY - droplet.y;
      const targetDistance = Math.hypot(toTargetX, toTargetY) + 1;

      const pullStrength = pointer.inside ? 1900 : 620;
      const pull = pullStrength / (targetDistance * targetDistance + 1100);

      const toCenterX = centerX - droplet.x;
      const toCenterY = centerY - droplet.y;
      const centerPull = 0.00085;

      droplet.vx += toTargetX * pull * delta * 60;
      droplet.vy += toTargetY * pull * delta * 60;

      droplet.vx += toCenterX * centerPull * delta * 60;
      droplet.vy += toCenterY * centerPull * delta * 60;

      droplet.vx += Math.sin(time * droplet.wobble + droplet.phase) * 0.014;
      droplet.vy += Math.cos(time * (droplet.wobble + 0.4) + droplet.phase) * 0.014;

      droplet.vx *= 0.91;
      droplet.vy *= 0.91;

      droplet.x += droplet.vx * delta * 60;
      droplet.y += droplet.vy * delta * 60;

      if (droplet.x < -40) droplet.x = width + 40;
      if (droplet.x > width + 40) droplet.x = -40;
      if (droplet.y < -40) droplet.y = height + 40;
      if (droplet.y > height + 40) droplet.y = -40;
    }

    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(120, 153, 247, 0.08)";
    for (let i = 0; i < droplets.length; i += 1) {
      for (let j = i + 1; j < droplets.length; j += 1) {
        const a = droplets[i];
        const b = droplets[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance > 82) {
          continue;
        }

        const alpha = 0.15 * (1 - distance / 82);
        ctx.strokeStyle = `rgba(128, 162, 255, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    ctx.filter = "blur(10px)";
    ctx.fillStyle = "rgba(21, 26, 43, 0.95)";
    for (const droplet of droplets) {
      ctx.beginPath();
      ctx.arc(droplet.x, droplet.y, droplet.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.filter = "blur(2px)";
    ctx.fillStyle = "rgba(159, 185, 255, 0.24)";
    for (const droplet of droplets) {
      ctx.beginPath();
      ctx.arc(droplet.x + droplet.size * 0.18, droplet.y - droplet.size * 0.2, droplet.size * 0.28, 0, Math.PI * 2);
      ctx.fill();
    }

    if (pointer.inside) {
      ctx.filter = "blur(18px)";
      const pulseRadius = 42 + Math.sin(time * 4.5) * 10;
      const cursorGlow = ctx.createRadialGradient(targetX, targetY, 0, targetX, targetY, pulseRadius);
      cursorGlow.addColorStop(0, "rgba(144, 178, 255, 0.34)");
      cursorGlow.addColorStop(1, "rgba(144, 178, 255, 0)");
      ctx.fillStyle = cursorGlow;
      ctx.beginPath();
      ctx.arc(targetX, targetY, pulseRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.filter = "none";
  }, []);

  const canvasRef = useRafCanvas({
    draw,
    fps: 30,
    trackPointer: true,
  });

  return <canvas className="effect-canvas effect-canvas--ferrofluid" ref={canvasRef} />;
}
