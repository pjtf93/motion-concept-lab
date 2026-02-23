import { useCallback } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

const POOLS = [
  { x: 0.22, y: 0.34, r: 0.28, hue: 194, speed: 0.6, drift: 0.05 },
  { x: 0.7, y: 0.28, r: 0.24, hue: 170, speed: 0.42, drift: 0.07 },
  { x: 0.42, y: 0.62, r: 0.31, hue: 212, speed: 0.52, drift: 0.08 },
  { x: 0.83, y: 0.68, r: 0.26, hue: 183, speed: 0.35, drift: 0.06 },
];

export default function ChromaticCausticsEffect() {
  const draw = useCallback(({ ctx, width, height, time }) => {
    const background = ctx.createLinearGradient(0, 0, 0, height);
    background.addColorStop(0, "#031728");
    background.addColorStop(0.46, "#062235");
    background.addColorStop(1, "#020d18");

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);

    ctx.globalCompositeOperation = "lighter";

    for (let layer = 0; layer < 64; layer += 1) {
      const progress = layer / 63;
      const baseY = progress * height;
      const amplitude = 7 + Math.sin(time * 0.9 + layer * 0.26) * 11;
      const density = 0.005 + (layer % 7) * 0.0007;
      const speed = 0.6 + (layer % 5) * 0.12;

      const hue = 175 + Math.sin(layer * 0.22 + time * 0.4) * 24;
      const alpha = 0.06 + (1 - progress) * 0.06;
      ctx.strokeStyle = `hsla(${hue}, 95%, 72%, ${alpha})`;
      ctx.lineWidth = 1;

      ctx.beginPath();
      for (let x = -12; x <= width + 12; x += 10) {
        const waveA = Math.sin(x * density + time * speed + layer * 0.8) * amplitude;
        const waveB = Math.sin(x * (density * 0.54) - time * speed * 0.66 + layer * 1.1) * (amplitude * 0.5);
        const y = baseY + waveA * 0.5 + waveB;

        if (x <= -12) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    }

    for (const pool of POOLS) {
      const px = width * (pool.x + Math.sin(time * pool.speed) * pool.drift);
      const py = height * (pool.y + Math.cos(time * (pool.speed * 0.8)) * pool.drift * 0.8);
      const radius = Math.min(width, height) * pool.r;

      const gradient = ctx.createRadialGradient(px, py, 0, px, py, radius);
      gradient.addColorStop(0, `hsla(${pool.hue}, 100%, 72%, 0.28)`);
      gradient.addColorStop(1, `hsla(${pool.hue}, 100%, 72%, 0)`);

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalCompositeOperation = "source-over";

    const haze = ctx.createLinearGradient(0, 0, width, height);
    haze.addColorStop(0, "rgba(4, 20, 38, 0.12)");
    haze.addColorStop(0.45, "rgba(5, 26, 40, 0.18)");
    haze.addColorStop(1, "rgba(1, 8, 16, 0.5)");

    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, width, height);
  }, []);

  const canvasRef = useRafCanvas({ draw, fps: 30 });

  return <canvas className="effect-canvas effect-canvas--caustics" ref={canvasRef} />;
}
