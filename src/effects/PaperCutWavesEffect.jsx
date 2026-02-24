import { useCallback } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

const LAYERS = [
  { color: "#f8dcbc", speed: 0.08, amp: 18, y: 0.66, density: 0.008 },
  { color: "#f0bf91", speed: 0.12, amp: 24, y: 0.6, density: 0.01 },
  { color: "#e09067", speed: 0.17, amp: 28, y: 0.54, density: 0.012 },
  { color: "#bb5f4b", speed: 0.24, amp: 34, y: 0.46, density: 0.014 },
  { color: "#7d3458", speed: 0.31, amp: 40, y: 0.38, density: 0.016 },
];

export default function PaperCutWavesEffect() {
  const draw = useCallback(({ ctx, width, height, time }) => {
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, "#251338");
    sky.addColorStop(1, "#14091d");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    const moon = ctx.createRadialGradient(width * 0.75, height * 0.22, 0, width * 0.75, height * 0.22, width * 0.1);
    moon.addColorStop(0, "rgba(255, 226, 188, 0.8)");
    moon.addColorStop(1, "rgba(255, 226, 188, 0)");
    ctx.fillStyle = moon;
    ctx.beginPath();
    ctx.arc(width * 0.75, height * 0.22, width * 0.1, 0, Math.PI * 2);
    ctx.fill();

    for (const layer of LAYERS) {
      const baseY = height * layer.y;
      ctx.fillStyle = layer.color;

      ctx.beginPath();
      ctx.moveTo(-20, height + 20);
      ctx.lineTo(-20, baseY);

      for (let x = -20; x <= width + 20; x += 12) {
        const y =
          baseY +
          Math.sin(x * layer.density + time * layer.speed * 14) * layer.amp +
          Math.sin(x * (layer.density * 0.55) - time * layer.speed * 9) * (layer.amp * 0.5);
        ctx.lineTo(x, y);
      }

      ctx.lineTo(width + 20, height + 20);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(18, 8, 27, 0.18)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = -20; x <= width + 20; x += 12) {
        const y =
          baseY +
          Math.sin(x * layer.density + time * layer.speed * 14) * layer.amp +
          Math.sin(x * (layer.density * 0.55) - time * layer.speed * 9) * (layer.amp * 0.5);
        if (x <= -20) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    }

    ctx.fillStyle = "rgba(12, 5, 18, 0.16)";
    for (let y = 0; y < height; y += 5) {
      ctx.fillRect(0, y, width, 1);
    }
  }, []);

  const canvasRef = useRafCanvas({ draw, fps: 30 });

  return <canvas className="effect-canvas effect-canvas--paper" ref={canvasRef} />;
}
