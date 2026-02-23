import { useCallback } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

const COLORS = [
  ["rgba(82, 56, 255, 0.85)", "rgba(82, 56, 255, 0)"],
  ["rgba(0, 214, 255, 0.85)", "rgba(0, 214, 255, 0)"],
  ["rgba(255, 74, 208, 0.75)", "rgba(255, 74, 208, 0)"],
  ["rgba(98, 255, 158, 0.7)", "rgba(98, 255, 158, 0)"],
];

export default function NeonPlasmaEffect() {
  const draw = useCallback(({ ctx, width, height, time }) => {
    const bg = ctx.createLinearGradient(0, 0, 0, height);
    bg.addColorStop(0, "#090117");
    bg.addColorStop(1, "#06050c");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    ctx.globalCompositeOperation = "lighter";

    for (let i = 0; i < 11; i += 1) {
      const phase = i * 0.72;
      const orbitA = 0.22 + i * 0.015;
      const orbitB = 0.19 + i * 0.012;

      const x = width * (0.5 + Math.sin(time * (0.34 + i * 0.017) + phase) * orbitA);
      const y = height * (0.5 + Math.cos(time * (0.27 + i * 0.014) - phase * 0.6) * orbitB);
      const radius = width * (0.15 + 0.02 * Math.sin(time * 1.2 + phase));

      const palette = COLORS[i % COLORS.length];
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, palette[0]);
      gradient.addColorStop(1, palette[1]);

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalCompositeOperation = "source-over";

    ctx.fillStyle = "rgba(2, 4, 12, 0.42)";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(174, 227, 255, 0.06)";
    ctx.lineWidth = 1;
    for (let y = 0; y < height; y += 4) {
      const drift = Math.sin(y * 0.04 + time * 0.9) * 6;
      ctx.beginPath();
      ctx.moveTo(-10 + drift, y + 0.5);
      ctx.lineTo(width + 10 + drift, y + 0.5);
      ctx.stroke();
    }

    const vignette = ctx.createRadialGradient(
      width * 0.5,
      height * 0.5,
      width * 0.12,
      width * 0.5,
      height * 0.5,
      width * 0.65
    );
    vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
    vignette.addColorStop(1, "rgba(0, 0, 0, 0.42)");

    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);
  }, []);

  const canvasRef = useRafCanvas({ draw, fps: 30 });

  return <canvas className="effect-canvas effect-canvas--neon" ref={canvasRef} />;
}
