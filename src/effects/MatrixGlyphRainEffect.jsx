import { useCallback, useRef } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

const GLYPHS = "01アイウエカキクケコサシスセソﾊﾋﾌﾍﾎΔΣΩЖΨ";
const FONT_SIZE = 16;

function createColumns(width, height) {
  const columnCount = Math.ceil(width / FONT_SIZE);

  return Array.from({ length: columnCount }, (_, index) => ({
    x: index * FONT_SIZE,
    y: -Math.random() * height,
    speed: 42 + Math.random() * 120,
    trail: 8 + Math.floor(Math.random() * 18),
  }));
}

function randomGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
}

export default function MatrixGlyphRainEffect() {
  const stateRef = useRef({
    width: 0,
    height: 0,
    columns: [],
  });

  const draw = useCallback(({ ctx, width, height, time, delta }) => {
    const state = stateRef.current;

    if (!state.columns.length || state.width !== width || state.height !== height) {
      state.width = width;
      state.height = height;
      state.columns = createColumns(width, height);
    }

    ctx.fillStyle = "rgba(2, 9, 6, 0.25)";
    ctx.fillRect(0, 0, width, height);

    const shade = ctx.createLinearGradient(0, 0, 0, height);
    shade.addColorStop(0, "rgba(4, 14, 10, 0.2)");
    shade.addColorStop(1, "rgba(1, 6, 4, 0.55)");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, width, height);

    ctx.font = `${FONT_SIZE}px "IBM Plex Mono", monospace`;
    ctx.textBaseline = "top";

    for (const column of state.columns) {
      column.y += column.speed * delta;

      if (column.y - column.trail * FONT_SIZE > height + FONT_SIZE * 2) {
        column.y = -Math.random() * height * 0.7;
        column.speed = 42 + Math.random() * 120;
        column.trail = 8 + Math.floor(Math.random() * 18);
      }

      for (let i = 0; i < column.trail; i += 1) {
        const y = column.y - i * FONT_SIZE;
        if (y < -FONT_SIZE || y > height + FONT_SIZE) {
          continue;
        }

        const alpha = 1 - i / column.trail;
        if (i === 0) {
          ctx.fillStyle = `rgba(210, 255, 227, ${0.85 * alpha})`;
        } else {
          ctx.fillStyle = `rgba(67, 255, 142, ${0.52 * alpha})`;
        }

        ctx.fillText(randomGlyph(), column.x, y);
      }
    }

    ctx.strokeStyle = "rgba(111, 255, 166, 0.06)";
    ctx.lineWidth = 1;
    for (let y = 0; y < height; y += 4) {
      const drift = Math.sin(time * 1.6 + y * 0.04) * 2;
      ctx.beginPath();
      ctx.moveTo(-10 + drift, y + 0.5);
      ctx.lineTo(width + 10 + drift, y + 0.5);
      ctx.stroke();
    }
  }, []);

  const canvasRef = useRafCanvas({ draw, fps: 30 });

  return <canvas className="effect-canvas effect-canvas--matrix" ref={canvasRef} />;
}
