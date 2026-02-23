import { useCallback, useRef } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

const PARTICLE_COUNT = 180;

function createParticles(width, height) {
  return Array.from({ length: PARTICLE_COUNT }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: -0.35 + Math.random() * 0.7,
    vy: -0.35 + Math.random() * 0.7,
    size: 0.8 + Math.random() * 2.6,
    glow: 0.2 + Math.random() * 0.8,
    phase: Math.random() * Math.PI * 2,
  }));
}

export default function BioluminescentEffect() {
  const stateRef = useRef({
    width: 0,
    height: 0,
    particles: [],
  });

  const draw = useCallback(({ ctx, width, height, time, delta, pointer }) => {
    const state = stateRef.current;

    if (!state.particles.length || state.width !== width || state.height !== height) {
      state.width = width;
      state.height = height;
      state.particles = createParticles(width, height);
    }

    const ocean = ctx.createLinearGradient(0, 0, 0, height);
    ocean.addColorStop(0, "#02101f");
    ocean.addColorStop(0.55, "#05233a");
    ocean.addColorStop(1, "#02131f");
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, width, height);

    const targetX = pointer.inside ? pointer.x * width : width * 0.5;
    const targetY = pointer.inside ? pointer.y * height : height * 0.55;

    for (const particle of state.particles) {
      const driftX = Math.sin(time * 0.8 + particle.phase + particle.y * 0.02) * 0.018;
      const driftY = Math.cos(time * 0.7 + particle.phase + particle.x * 0.018) * 0.013;

      particle.vx += driftX;
      particle.vy += driftY;

      if (pointer.inside) {
        const dx = targetX - particle.x;
        const dy = targetY - particle.y;
        const dist = Math.hypot(dx, dy) + 1;
        const attract = Math.min(0.018, 1 / (dist * 0.35));

        particle.vx += dx * attract * delta * 18;
        particle.vy += dy * attract * delta * 18;
      }

      particle.vx *= 0.97;
      particle.vy *= 0.97;

      particle.x += particle.vx * delta * 60;
      particle.y += particle.vy * delta * 60;

      if (particle.x < -10) particle.x = width + 10;
      if (particle.x > width + 10) particle.x = -10;
      if (particle.y < -10) particle.y = height + 10;
      if (particle.y > height + 10) particle.y = -10;
    }

    ctx.globalCompositeOperation = "lighter";

    for (const particle of state.particles) {
      const twinkle = 0.35 + 0.65 * Math.sin(time * (1.2 + particle.glow) + particle.phase) ** 2;
      const radius = particle.size * (0.8 + twinkle * 0.8);

      const glow = ctx.createRadialGradient(
        particle.x,
        particle.y,
        0,
        particle.x,
        particle.y,
        radius * 6
      );
      glow.addColorStop(0, `rgba(137, 255, 238, ${0.3 * twinkle})`);
      glow.addColorStop(1, "rgba(137, 255, 238, 0)");

      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, radius * 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(186, 255, 244, ${0.7 * twinkle})`;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    if (pointer.inside) {
      const pulse = 34 + Math.sin(time * 4.8) * 14;
      ctx.strokeStyle = "rgba(111, 248, 226, 0.42)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(targetX, targetY, pulse, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(111, 248, 226, 0.2)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(targetX, targetY, pulse * 1.55, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.globalCompositeOperation = "source-over";

    const haze = ctx.createLinearGradient(0, 0, 0, height);
    haze.addColorStop(0, "rgba(4, 11, 17, 0.15)");
    haze.addColorStop(1, "rgba(1, 5, 9, 0.4)");
    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, width, height);
  }, []);

  const canvasRef = useRafCanvas({
    draw,
    fps: 30,
    trackPointer: true,
  });

  return <canvas className="effect-canvas effect-canvas--biolum" ref={canvasRef} />;
}
