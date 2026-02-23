import { useCallback, useRef } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

const MAX_PARTICLES = 560;

function spawnParticle(width, emitterX, tint) {
  return {
    x: emitterX + (Math.random() - 0.5) * 18,
    y: -16 + Math.random() * 10,
    vx: (Math.random() - 0.5) * 0.35,
    vy: 0.18 + Math.random() * 0.32,
    radius: 2 + Math.random() * 8,
    life: 0.38 + Math.random() * 0.92,
    tint,
    swirl: 0.2 + Math.random() * 1.6,
    phase: Math.random() * Math.PI * 2,
  };
}

export default function InkWaterEffect() {
  const particlesRef = useRef([]);

  const draw = useCallback(({ ctx, width, height, time, delta }) => {
    const particles = particlesRef.current;

    ctx.fillStyle = "rgba(8, 13, 22, 0.11)";
    ctx.fillRect(0, 0, width, height);

    const emissionBase = 5 + Math.floor((Math.sin(time * 0.8) + 1.4) * 2.4);
    const emitters = [
      { x: width * (0.32 + Math.sin(time * 0.28) * 0.08), tint: "indigo" },
      { x: width * (0.62 + Math.cos(time * 0.31) * 0.07), tint: "teal" },
    ];

    for (const emitter of emitters) {
      for (let i = 0; i < emissionBase; i += 1) {
        if (particles.length >= MAX_PARTICLES) {
          break;
        }
        particles.push(spawnParticle(width, emitter.x, emitter.tint));
      }
    }

    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const particle = particles[i];

      const drift = Math.sin(time * particle.swirl + particle.phase + particle.y * 0.03) * 0.011;
      particle.vx += drift;
      particle.vy += 0.012 * delta * 60;

      particle.vx *= 0.994;
      particle.vy *= 0.992;

      particle.x += particle.vx * delta * 60;
      particle.y += particle.vy * delta * 60;

      particle.radius += 0.015;
      particle.life -= delta * 0.18;

      if (particle.life <= 0 || particle.y > height + 40) {
        particles.splice(i, 1);
      }
    }

    ctx.globalCompositeOperation = "source-over";

    for (const particle of particles) {
      const alpha = Math.max(0, Math.min(1, particle.life));
      const radius = particle.radius;

      const gradient = ctx.createRadialGradient(
        particle.x,
        particle.y,
        radius * 0.2,
        particle.x,
        particle.y,
        radius
      );

      if (particle.tint === "teal") {
        gradient.addColorStop(0, `rgba(102, 201, 197, ${alpha * 0.24})`);
        gradient.addColorStop(1, "rgba(13, 36, 52, 0)");
      } else {
        gradient.addColorStop(0, `rgba(130, 116, 214, ${alpha * 0.24})`);
        gradient.addColorStop(1, "rgba(20, 18, 48, 0)");
      }

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalCompositeOperation = "overlay";
    const cloud = ctx.createLinearGradient(0, 0, width, height);
    cloud.addColorStop(0, "rgba(90, 94, 210, 0.18)");
    cloud.addColorStop(0.5, "rgba(20, 56, 74, 0.1)");
    cloud.addColorStop(1, "rgba(150, 92, 188, 0.12)");
    ctx.fillStyle = cloud;
    ctx.fillRect(0, 0, width, height);

    ctx.globalCompositeOperation = "source-over";
  }, []);

  const canvasRef = useRafCanvas({ draw, fps: 30 });

  return <canvas className="effect-canvas effect-canvas--ink" ref={canvasRef} />;
}
