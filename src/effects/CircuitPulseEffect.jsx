import { useCallback, useRef } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

const GRID = 44;
const PULSE_COUNT = 16;

function randomPulse(width, height) {
  const horizontal = Math.random() > 0.5;

  return {
    horizontal,
    lane: Math.floor(Math.random() * (horizontal ? height / GRID : width / GRID)),
    progress: Math.random(),
    speed: 0.15 + Math.random() * 0.32,
    hue: 186 + Math.random() * 80,
  };
}

export default function CircuitPulseEffect() {
  const stateRef = useRef({
    width: 0,
    height: 0,
    pulses: [],
  });

  const draw = useCallback(({ ctx, width, height, time, delta }) => {
    const state = stateRef.current;

    if (!state.pulses.length || state.width !== width || state.height !== height) {
      state.width = width;
      state.height = height;
      state.pulses = Array.from({ length: PULSE_COUNT }, () => randomPulse(width, height));
    }

    const background = ctx.createLinearGradient(0, 0, width, height);
    background.addColorStop(0, "#0a0f1d");
    background.addColorStop(0.6, "#081426");
    background.addColorStop(1, "#040812");

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(120, 168, 255, 0.12)";
    ctx.lineWidth = 1;

    for (let x = 0; x <= width; x += GRID) {
      const wobble = Math.sin(time * 0.5 + x * 0.015) * 1.8;
      ctx.beginPath();
      ctx.moveTo(x + wobble, 0);
      ctx.lineTo(x + wobble, height);
      ctx.stroke();
    }

    for (let y = 0; y <= height; y += GRID) {
      const wobble = Math.sin(time * 0.42 + y * 0.02) * 1.5;
      ctx.beginPath();
      ctx.moveTo(0, y + wobble);
      ctx.lineTo(width, y + wobble);
      ctx.stroke();
    }

    for (const pulse of state.pulses) {
      pulse.progress += pulse.speed * delta;

      if (pulse.progress > 1.2) {
        const replacement = randomPulse(width, height);
        pulse.horizontal = replacement.horizontal;
        pulse.lane = replacement.lane;
        pulse.progress = -0.1;
        pulse.speed = replacement.speed;
        pulse.hue = replacement.hue;
      }

      const alpha = 0.8;
      const length = GRID * 2.4;

      if (pulse.horizontal) {
        const y = pulse.lane * GRID + GRID * 0.5;
        const x = pulse.progress * (width + length) - length;

        const gradient = ctx.createLinearGradient(x - length, y, x + length, y);
        gradient.addColorStop(0, `hsla(${pulse.hue}, 98%, 66%, 0)`);
        gradient.addColorStop(0.5, `hsla(${pulse.hue}, 98%, 66%, ${alpha})`);
        gradient.addColorStop(1, `hsla(${pulse.hue}, 98%, 66%, 0)`);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(x - length, y);
        ctx.lineTo(x + length, y);
        ctx.stroke();
      } else {
        const x = pulse.lane * GRID + GRID * 0.5;
        const y = pulse.progress * (height + length) - length;

        const gradient = ctx.createLinearGradient(x, y - length, x, y + length);
        gradient.addColorStop(0, `hsla(${pulse.hue}, 98%, 66%, 0)`);
        gradient.addColorStop(0.5, `hsla(${pulse.hue}, 98%, 66%, ${alpha})`);
        gradient.addColorStop(1, `hsla(${pulse.hue}, 98%, 66%, 0)`);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(x, y - length);
        ctx.lineTo(x, y + length);
        ctx.stroke();
      }
    }

    ctx.fillStyle = "rgba(122, 182, 255, 0.2)";
    for (let y = GRID * 0.5; y < height; y += GRID * 2) {
      for (let x = GRID * 0.5; x < width; x += GRID * 2) {
        const flicker = 0.2 + 0.8 * Math.sin(time * 2.3 + x * 0.01 + y * 0.02) ** 2;
        ctx.globalAlpha = flicker * 0.6;
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;
  }, []);

  const canvasRef = useRafCanvas({ draw, fps: 30 });

  return <canvas className="effect-canvas effect-canvas--circuit" ref={canvasRef} />;
}
