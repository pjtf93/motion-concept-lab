import { useCallback } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

export default function HeatHazeEffect() {
  const draw = useCallback(({ ctx, width, height, time }) => {
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, "#5e7ea4");
    sky.addColorStop(0.42, "#d4b47b");
    sky.addColorStop(1, "#b97740");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    const sunX = width * 0.18;
    const sunY = height * 0.22;
    const sunRadius = Math.min(width, height) * 0.16;
    const sun = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunRadius);
    sun.addColorStop(0, "rgba(255, 244, 187, 0.95)");
    sun.addColorStop(1, "rgba(255, 244, 187, 0)");
    ctx.fillStyle = sun;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunRadius, 0, Math.PI * 2);
    ctx.fill();

    const duneA = ctx.createLinearGradient(0, height * 0.48, 0, height * 0.9);
    duneA.addColorStop(0, "rgba(180, 106, 48, 0.18)");
    duneA.addColorStop(1, "rgba(100, 52, 24, 0.72)");
    ctx.fillStyle = duneA;
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, height * 0.62);
    for (let x = 0; x <= width; x += 12) {
      const y = height * 0.64 + Math.sin(x * 0.008 + time * 0.14) * 24;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();

    const duneB = ctx.createLinearGradient(0, height * 0.54, 0, height);
    duneB.addColorStop(0, "rgba(89, 44, 20, 0.2)");
    duneB.addColorStop(1, "rgba(45, 20, 10, 0.8)");
    ctx.fillStyle = duneB;
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, height * 0.75);
    for (let x = 0; x <= width; x += 16) {
      const y = height * 0.78 + Math.sin(x * 0.01 - time * 0.1 + 1.7) * 18;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(255, 246, 219, 0.07)";
    for (let y = height * 0.42; y < height * 0.95; y += 3) {
      const warpA = Math.sin(y * 0.08 + time * 2.4) * 5;
      const warpB = Math.sin(y * 0.03 - time * 1.6) * 3;
      const offset = warpA + warpB;

      ctx.beginPath();
      ctx.moveTo(-20 + offset, y);
      ctx.lineTo(width + 20 + offset, y);
      ctx.stroke();
    }

    ctx.globalCompositeOperation = "soft-light";
    ctx.fillStyle = "rgba(255, 223, 178, 0.24)";
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = "source-over";

    const vignette = ctx.createRadialGradient(
      width * 0.5,
      height * 0.6,
      width * 0.2,
      width * 0.5,
      height * 0.6,
      width * 0.85
    );
    vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
    vignette.addColorStop(1, "rgba(38, 20, 8, 0.44)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);
  }, []);

  const canvasRef = useRafCanvas({ draw, fps: 30 });

  return <canvas className="effect-canvas effect-canvas--heat" ref={canvasRef} />;
}
