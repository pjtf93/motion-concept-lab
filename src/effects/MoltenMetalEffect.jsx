import { useCallback, useRef } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

function createSpark(width, height, time) {
  const x = width * (0.18 + Math.random() * 0.64);
  const y = height * (0.6 + Math.random() * 0.2);

  return {
    x,
    y,
    vx: -0.6 + Math.random() * 1.2,
    vy: -1.3 - Math.random() * 1.2,
    life: 0.6 + Math.random() * 0.8,
    born: time,
  };
}

export default function MoltenMetalEffect() {
  const sparksRef = useRef([]);

  const draw = useCallback(({ ctx, width, height, time, delta }) => {
    const sparks = sparksRef.current;

    const background = ctx.createLinearGradient(0, 0, 0, height);
    background.addColorStop(0, "#141113");
    background.addColorStop(1, "#050304");
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);

    const topPoints = [];
    const bottomPoints = [];

    for (let x = -20; x <= width + 20; x += 10) {
      const topY =
        height * 0.34 +
        Math.sin(x * 0.013 + time * 1.3) * 18 +
        Math.sin(x * 0.005 - time * 0.8) * 12;

      const bottomY =
        topY +
        height * 0.27 +
        Math.sin(x * 0.009 - time * 1.1 + 0.8) * 16 +
        Math.cos(x * 0.004 + time * 0.6) * 8;

      topPoints.push([x, topY]);
      bottomPoints.push([x, bottomY]);
    }

    ctx.beginPath();
    ctx.moveTo(topPoints[0][0], topPoints[0][1]);
    for (const [x, y] of topPoints) {
      ctx.lineTo(x, y);
    }
    for (let i = bottomPoints.length - 1; i >= 0; i -= 1) {
      ctx.lineTo(bottomPoints[i][0], bottomPoints[i][1]);
    }
    ctx.closePath();

    const riverFill = ctx.createLinearGradient(0, height * 0.25, 0, height * 0.92);
    riverFill.addColorStop(0, "rgba(139, 58, 18, 0.95)");
    riverFill.addColorStop(0.5, "rgba(255, 121, 28, 0.95)");
    riverFill.addColorStop(1, "rgba(255, 196, 86, 0.92)");
    ctx.fillStyle = riverFill;
    ctx.fill();

    ctx.save();
    ctx.clip();

    ctx.globalCompositeOperation = "lighter";
    ctx.lineWidth = 2;
    for (let i = 0; i < 8; i += 1) {
      const hue = 32 + i * 3;
      ctx.strokeStyle = `hsla(${hue}, 98%, 68%, 0.26)`;
      ctx.beginPath();
      for (let x = -10; x <= width + 10; x += 8) {
        const y =
          height * (0.47 + i * 0.018) +
          Math.sin(x * 0.02 + time * (2.1 + i * 0.2) + i) * (6 + i * 0.6);

        if (x === -10) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    }

    ctx.globalCompositeOperation = "source-over";
    ctx.restore();

    const spawnCount = 2 + Math.floor(Math.max(0, Math.sin(time * 2.7)) * 3);
    for (let i = 0; i < spawnCount; i += 1) {
      if (sparks.length < 110) {
        sparks.push(createSpark(width, height, time));
      }
    }

    for (let i = sparks.length - 1; i >= 0; i -= 1) {
      const spark = sparks[i];

      spark.vy += 0.04;
      spark.vx *= 0.995;
      spark.vy *= 0.994;

      spark.x += spark.vx * delta * 60;
      spark.y += spark.vy * delta * 60;
      spark.life -= delta * 0.55;

      if (spark.life <= 0 || spark.y > height + 24 || spark.x < -20 || spark.x > width + 20) {
        sparks.splice(i, 1);
      }
    }

    ctx.globalCompositeOperation = "lighter";
    for (const spark of sparks) {
      const alpha = Math.max(0, spark.life);
      ctx.fillStyle = `rgba(255, 229, 153, ${alpha})`;
      ctx.beginPath();
      ctx.arc(spark.x, spark.y, 1.2 + alpha * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalCompositeOperation = "source-over";

    const vignette = ctx.createRadialGradient(
      width * 0.5,
      height * 0.56,
      width * 0.08,
      width * 0.5,
      height * 0.56,
      width * 0.72
    );
    vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
    vignette.addColorStop(1, "rgba(0, 0, 0, 0.5)");

    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);
  }, []);

  const canvasRef = useRafCanvas({ draw, fps: 30 });

  return <canvas className="effect-canvas effect-canvas--molten" ref={canvasRef} />;
}
