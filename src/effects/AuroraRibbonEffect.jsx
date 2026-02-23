import { useCallback } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

const RIBBONS = [
  { hue: 148, alpha: 0.36, width: 42, speed: 0.42, offset: 0.0, amp: 28 },
  { hue: 188, alpha: 0.33, width: 34, speed: 0.54, offset: 1.4, amp: 22 },
  { hue: 278, alpha: 0.24, width: 26, speed: 0.62, offset: 2.2, amp: 18 },
];

export default function AuroraRibbonEffect() {
  const draw = useCallback(({ ctx, width, height, time }) => {
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, "#050816");
    sky.addColorStop(1, "#0b1a2f");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < 80; i += 1) {
      const x = ((i * 97.37) % 1) * width;
      const y = ((i * 61.17) % 1) * (height * 0.62);
      const twinkle = 0.25 + 0.75 * Math.sin(time * 1.3 + i * 2.4) ** 2;
      ctx.fillStyle = `rgba(212, 232, 255, ${0.2 * twinkle})`;
      ctx.beginPath();
      ctx.arc(x, y, 0.7 + (i % 3) * 0.3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalCompositeOperation = "lighter";

    for (const ribbon of RIBBONS) {
      ctx.beginPath();

      for (let x = -20; x <= width + 20; x += 10) {
        const normalizedX = x / width;
        const y =
          height * (0.2 + normalizedX * 0.25) +
          Math.sin(normalizedX * 6.5 + time * ribbon.speed + ribbon.offset) * ribbon.amp +
          Math.sin(normalizedX * 16.0 - time * (ribbon.speed * 0.7) + ribbon.offset * 2.5) * (ribbon.amp * 0.34);

        if (x === -20) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.lineWidth = ribbon.width;
      ctx.strokeStyle = `hsla(${ribbon.hue}, 98%, 65%, ${ribbon.alpha})`;
      ctx.stroke();

      ctx.lineWidth = ribbon.width * 0.42;
      ctx.strokeStyle = `hsla(${ribbon.hue + 20}, 96%, 82%, ${ribbon.alpha * 0.6})`;
      ctx.stroke();
    }

    ctx.globalCompositeOperation = "source-over";

    const fog = ctx.createLinearGradient(0, 0, 0, height);
    fog.addColorStop(0, "rgba(3, 9, 16, 0.12)");
    fog.addColorStop(1, "rgba(5, 8, 12, 0.45)");
    ctx.fillStyle = fog;
    ctx.fillRect(0, 0, width, height);

    const mountain = ctx.createLinearGradient(0, height * 0.62, 0, height);
    mountain.addColorStop(0, "rgba(9, 16, 28, 0.2)");
    mountain.addColorStop(1, "rgba(2, 7, 14, 0.92)");

    ctx.fillStyle = mountain;
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, height * 0.68);

    for (let x = 0; x <= width; x += 20) {
      const y =
        height * 0.72 +
        Math.sin(x * 0.011 + time * 0.09) * 9 +
        Math.sin(x * 0.004 - time * 0.05) * 5;
      ctx.lineTo(x, y);
    }

    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();
  }, []);

  const canvasRef = useRafCanvas({ draw, fps: 30 });

  return <canvas className="effect-canvas effect-canvas--aurora" ref={canvasRef} />;
}
