import { useCallback } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

export default function SynthwaveGridEffect() {
  const draw = useCallback(({ ctx, width, height, time }) => {
    const horizonY = height * 0.45;
    const centerX = width * 0.5;

    const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
    sky.addColorStop(0, "#14042b");
    sky.addColorStop(0.5, "#2c1454");
    sky.addColorStop(1, "#6f2d8f");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, horizonY);

    const ground = ctx.createLinearGradient(0, horizonY, 0, height);
    ground.addColorStop(0, "#090012");
    ground.addColorStop(1, "#020007");
    ctx.fillStyle = ground;
    ctx.fillRect(0, horizonY, width, height - horizonY);

    const sunX = centerX;
    const sunY = horizonY - height * 0.12;
    const sunR = Math.min(width, height) * 0.16;

    const sun = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunR);
    sun.addColorStop(0, "rgba(255, 198, 110, 0.95)");
    sun.addColorStop(0.55, "rgba(255, 110, 140, 0.88)");
    sun.addColorStop(1, "rgba(255, 110, 140, 0)");
    ctx.fillStyle = sun;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(255, 220, 160, 0.28)";
    ctx.lineWidth = 2;
    for (let i = -9; i <= 9; i += 1) {
      const y = sunY + i * 6;
      const stripeWidth = Math.cos((i / 9) * Math.PI * 0.5) * sunR * 1.7;
      ctx.beginPath();
      ctx.moveTo(sunX - stripeWidth, y);
      ctx.lineTo(sunX + stripeWidth, y);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(255, 88, 210, 0.5)";
    ctx.lineWidth = 1.2;

    for (let i = -18; i <= 18; i += 1) {
      const baseX = centerX + i * (width * 0.045);
      const wobble = Math.sin(time * 0.9 + i * 0.4) * 4;

      ctx.beginPath();
      ctx.moveTo(baseX + wobble * 0.2, horizonY);
      ctx.lineTo(centerX + (baseX - centerX) * 2.3 + wobble, height);
      ctx.stroke();
    }

    const laneOffset = (time * 0.3) % 1;
    for (let i = 1; i <= 28; i += 1) {
      const t = ((i / 28 + laneOffset) % 1) ** 2;
      const y = horizonY + t * (height - horizonY);
      const alpha = 0.12 + (1 - t) * 0.34;

      ctx.strokeStyle = `rgba(118, 214, 255, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const glow = ctx.createLinearGradient(0, horizonY - 24, 0, horizonY + 36);
    glow.addColorStop(0, "rgba(255, 88, 210, 0.18)");
    glow.addColorStop(1, "rgba(255, 88, 210, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, horizonY - 24, width, 60);
  }, []);

  const canvasRef = useRafCanvas({ draw, fps: 30 });

  return <canvas className="effect-canvas effect-canvas--synthwave" ref={canvasRef} />;
}
