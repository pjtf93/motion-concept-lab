import { useCallback } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

export default function TopographicDunesEffect() {
  const draw = useCallback(({ ctx, width, height, time }) => {
    const sand = ctx.createLinearGradient(0, 0, 0, height);
    sand.addColorStop(0, "#2e261f");
    sand.addColorStop(0.45, "#4b3a2e");
    sand.addColorStop(1, "#a47f53");
    ctx.fillStyle = sand;
    ctx.fillRect(0, 0, width, height);

    for (let layer = 0; layer < 60; layer += 1) {
      const progress = layer / 59;
      const yBase = height * (0.12 + progress * 0.86);
      const amplitude = 6 + progress * 20;
      const density = 0.008 + progress * 0.01;
      const speed = 0.12 + progress * 0.34;

      const alpha = 0.08 + (1 - progress) * 0.2;
      const warm = 28 + progress * 18;
      ctx.strokeStyle = `hsla(${warm}, 58%, ${56 - progress * 18}%, ${alpha})`;
      ctx.lineWidth = 1;

      ctx.beginPath();
      for (let x = -10; x <= width + 10; x += 8) {
        const waveA = Math.sin(x * density + time * speed + layer * 0.33) * amplitude;
        const waveB = Math.sin(x * (density * 0.42) - time * (speed * 0.55) + layer * 0.91) * (amplitude * 0.42);
        const y = yBase + waveA * 0.45 + waveB;

        if (x === -10) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    }

    const shadow = ctx.createLinearGradient(0, height * 0.52, 0, height);
    shadow.addColorStop(0, "rgba(42, 23, 10, 0)");
    shadow.addColorStop(1, "rgba(18, 10, 4, 0.5)");
    ctx.fillStyle = shadow;
    ctx.fillRect(0, 0, width, height);

    ctx.globalCompositeOperation = "overlay";
    ctx.fillStyle = "rgba(255, 197, 130, 0.09)";
    for (let x = -20; x < width + 40; x += 28) {
      const stripeWidth = 10 + (Math.sin(time * 0.6 + x * 0.03) + 1) * 6;
      ctx.fillRect(x + Math.sin(time + x * 0.01) * 12, 0, stripeWidth, height);
    }

    ctx.globalCompositeOperation = "source-over";
  }, []);

  const canvasRef = useRafCanvas({ draw, fps: 30 });

  return <canvas className="effect-canvas effect-canvas--dunes" ref={canvasRef} />;
}
