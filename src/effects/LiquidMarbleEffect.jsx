import { useCallback } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

export default function LiquidMarbleEffect() {
  const draw = useCallback(({ ctx, width, height, time }) => {
    const background = ctx.createLinearGradient(0, 0, width, height);
    background.addColorStop(0, "#12081f");
    background.addColorStop(0.5, "#1c0f2f");
    background.addColorStop(1, "#090513");
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);

    ctx.globalCompositeOperation = "lighter";

    const stripeStep = 9;
    const ribbonWidth = 7;

    for (let x = -40; x <= width + 40; x += stripeStep) {
      const normalized = x / width;
      const hue = 190 + Math.sin(normalized * 8 + time * 0.5) * 120;
      const sat = 70 + Math.sin(time * 0.8 + normalized * 10) * 16;
      const lum = 50 + Math.cos(time * 0.6 + normalized * 9) * 12;

      ctx.strokeStyle = `hsla(${hue}, ${sat}%, ${lum}%, 0.24)`;
      ctx.lineWidth = ribbonWidth;

      ctx.beginPath();
      for (let y = -20; y <= height + 20; y += 10) {
        const warpA = Math.sin(y * 0.028 + time * 1.2 + x * 0.02) * 26;
        const warpB = Math.sin(y * 0.011 - time * 0.8 + x * 0.014) * 40;
        const warpC = Math.cos(y * 0.017 + time * 0.66 + x * 0.01) * 14;

        const px = x + warpA + warpB * 0.42 + warpC;
        if (y <= -20) {
          ctx.moveTo(px, y);
        } else {
          ctx.lineTo(px, y);
        }
      }
      ctx.stroke();
    }

    ctx.globalCompositeOperation = "source-over";

    const sheen = ctx.createLinearGradient(0, 0, width, 0);
    sheen.addColorStop(0, "rgba(255, 172, 212, 0.08)");
    sheen.addColorStop(0.5, "rgba(164, 238, 255, 0.06)");
    sheen.addColorStop(1, "rgba(255, 172, 212, 0.08)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
    for (let y = 0; y < height; y += 3) {
      ctx.beginPath();
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(width, y + 0.5);
      ctx.stroke();
    }
  }, []);

  const canvasRef = useRafCanvas({ draw, fps: 30 });

  return <canvas className="effect-canvas effect-canvas--marble" ref={canvasRef} />;
}
