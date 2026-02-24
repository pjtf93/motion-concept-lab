import { useCallback, useRef } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

const BLIP_COUNT = 28;

function createBlips() {
  return Array.from({ length: BLIP_COUNT }, () => ({
    angle: Math.random() * Math.PI * 2,
    distance: 0.06 + Math.random() * 0.9,
    pulse: Math.random(),
    speed: 0.24 + Math.random() * 0.62,
  }));
}

export default function RadarSweepEffect() {
  const stateRef = useRef({
    blips: createBlips(),
  });

  const draw = useCallback(({ ctx, width, height, time, delta }) => {
    const cx = width * 0.5;
    const cy = height * 0.55;
    const radius = Math.min(width, height) * 0.42;

    const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.4);
    bg.addColorStop(0, "#052014");
    bg.addColorStop(0.72, "#04160f");
    bg.addColorStop(1, "#010a06");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(109, 255, 173, 0.2)";
    ctx.lineWidth = 1;

    for (let i = 1; i <= 5; i += 1) {
      ctx.beginPath();
      ctx.arc(cx, cy, (radius * i) / 5, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
      ctx.stroke();
    }

    const sweepAngle = (time * 0.9) % (Math.PI * 2);

    const sweep = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    sweep.addColorStop(0, "rgba(130, 255, 175, 0.22)");
    sweep.addColorStop(1, "rgba(130, 255, 175, 0)");

    ctx.fillStyle = sweep;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, sweepAngle - 0.33, sweepAngle + 0.05);
    ctx.closePath();
    ctx.fill();

    const blips = stateRef.current.blips;

    for (const blip of blips) {
      blip.pulse += blip.speed * delta;
      if (blip.pulse > 1) {
        blip.pulse -= 1;
      }

      const distance = blip.distance * radius;
      const x = cx + Math.cos(blip.angle) * distance;
      const y = cy + Math.sin(blip.angle) * distance;

      const deltaAngle = Math.atan2(Math.sin(sweepAngle - blip.angle), Math.cos(sweepAngle - blip.angle));
      const closeToSweep = Math.abs(deltaAngle) < 0.2;
      const base = 0.2 + Math.sin(blip.pulse * Math.PI) * 0.35;
      const alpha = closeToSweep ? 0.92 : base;

      ctx.fillStyle = `rgba(170, 255, 205, ${alpha})`;
      ctx.beginPath();
      ctx.arc(x, y, 1.7 + alpha * 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "rgba(141, 255, 191, 0.42)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "rgba(10, 20, 16, 0.35)";
    ctx.fillRect(0, 0, width, height);
  }, []);

  const canvasRef = useRafCanvas({ draw, fps: 30 });

  return <canvas className="effect-canvas effect-canvas--radar" ref={canvasRef} />;
}
