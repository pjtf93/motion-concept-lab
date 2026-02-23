import { useCallback } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

const CLOUDS = [
  { y: 0.28, speed: 0.02, density: 0.008, amp: 36, alpha: 0.28 },
  { y: 0.45, speed: 0.03, density: 0.01, amp: 30, alpha: 0.24 },
  { y: 0.62, speed: 0.04, density: 0.012, amp: 24, alpha: 0.2 },
  { y: 0.78, speed: 0.05, density: 0.014, amp: 18, alpha: 0.16 },
];

export default function CloudChamberEffect() {
  const draw = useCallback(({ ctx, width, height, time }) => {
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, "#080f22");
    sky.addColorStop(0.5, "#11264a");
    sky.addColorStop(1, "#2c4165");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    const moonX = width * 0.78;
    const moonY = height * 0.22;
    const moonR = Math.min(width, height) * 0.11;

    const moon = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, moonR);
    moon.addColorStop(0, "rgba(240, 244, 255, 0.95)");
    moon.addColorStop(1, "rgba(240, 244, 255, 0)");
    ctx.fillStyle = moon;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
    ctx.fill();

    for (const cloud of CLOUDS) {
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = `rgba(216, 233, 255, ${cloud.alpha})`;
      ctx.beginPath();

      ctx.moveTo(-20, height * cloud.y);
      for (let x = -20; x <= width + 20; x += 12) {
        const y =
          height * cloud.y +
          Math.sin(x * cloud.density + time * cloud.speed * 90) * cloud.amp +
          Math.sin(x * (cloud.density * 0.55) - time * cloud.speed * 48) * (cloud.amp * 0.45);
        ctx.lineTo(x, y);
      }

      ctx.lineTo(width + 20, height + 20);
      ctx.lineTo(-20, height + 20);
      ctx.closePath();
      ctx.fill();
    }

    ctx.globalCompositeOperation = "source-over";

    for (let i = 0; i < 90; i += 1) {
      const x = ((i * 71.3) % 1) * width;
      const y = ((i * 41.9) % 1) * (height * 0.68);
      const twinkle = 0.35 + 0.65 * Math.sin(time * 0.9 + i) ** 2;
      ctx.fillStyle = `rgba(245, 248, 255, ${0.35 * twinkle})`;
      ctx.fillRect(x, y, 1.2, 1.2);
    }

    const fog = ctx.createLinearGradient(0, 0, 0, height);
    fog.addColorStop(0, "rgba(9, 20, 42, 0.03)");
    fog.addColorStop(1, "rgba(2, 6, 14, 0.42)");
    ctx.fillStyle = fog;
    ctx.fillRect(0, 0, width, height);
  }, []);

  const canvasRef = useRafCanvas({ draw, fps: 30 });

  return <canvas className="effect-canvas effect-canvas--cloud" ref={canvasRef} />;
}
