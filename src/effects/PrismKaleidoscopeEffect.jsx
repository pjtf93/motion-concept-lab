import { useCallback } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

const SLICES = 14;

export default function PrismKaleidoscopeEffect() {
  const draw = useCallback(({ ctx, width, height, time }) => {
    const background = ctx.createRadialGradient(
      width * 0.5,
      height * 0.5,
      0,
      width * 0.5,
      height * 0.5,
      width * 0.7
    );
    background.addColorStop(0, "#1a0f2f");
    background.addColorStop(1, "#07040f");
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.5;
    const radius = Math.min(width, height) * 0.58;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.globalCompositeOperation = "lighter";

    const sliceAngle = (Math.PI * 2) / SLICES;

    for (let i = 0; i < SLICES; i += 1) {
      const angle = i * sliceAngle + time * 0.22;
      const hue = 190 + Math.sin(time * 0.8 + i * 0.7) * 120;

      ctx.save();
      ctx.rotate(angle);

      if (i % 2 === 1) {
        ctx.scale(1, -1);
      }

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(radius * 0.16, -radius * 0.12);
      ctx.bezierCurveTo(
        radius * 0.34,
        -radius * (0.18 + Math.sin(time * 0.9 + i) * 0.08),
        radius * 0.6,
        radius * (0.14 + Math.cos(time * 1.2 + i) * 0.12),
        radius,
        0
      );
      ctx.lineTo(radius * 0.3, radius * 0.14);
      ctx.closePath();

      const gradient = ctx.createLinearGradient(0, -radius * 0.25, radius, radius * 0.2);
      gradient.addColorStop(0, `hsla(${hue}, 98%, 68%, 0.42)`);
      gradient.addColorStop(1, `hsla(${hue + 44}, 100%, 62%, 0.1)`);

      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.restore();
    }

    ctx.globalCompositeOperation = "source-over";

    const core = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 0.34);
    core.addColorStop(0, "rgba(255, 236, 198, 0.3)");
    core.addColorStop(1, "rgba(255, 236, 198, 0)");
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.34, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    ctx.strokeStyle = "rgba(210, 176, 255, 0.1)";
    for (let y = 0; y < height; y += 4) {
      ctx.beginPath();
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(width, y + 0.5);
      ctx.stroke();
    }
  }, []);

  const canvasRef = useRafCanvas({ draw, fps: 30 });

  return <canvas className="effect-canvas effect-canvas--prism" ref={canvasRef} />;
}
