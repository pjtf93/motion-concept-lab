import { useCallback, useRef } from "react";
import useRafCanvas from "../hooks/useRafCanvas.js";

function createBall(width, height) {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: -0.6 + Math.random() * 1.2,
    vy: -0.6 + Math.random() * 1.2,
    radius: 9 + Math.random() * 13,
  };
}

function initState() {
  return {
    bufferCanvas: null,
    bufferCtx: null,
    imageData: null,
    balls: [],
    pixelWidth: 0,
    pixelHeight: 0,
  };
}

export default function PixelGooEffect() {
  const stateRef = useRef(initState());

  const draw = useCallback(({ ctx, width, height, delta }) => {
    const state = stateRef.current;

    const targetPixelWidth = Math.max(96, Math.floor(width / 6));
    const targetPixelHeight = Math.max(58, Math.floor(height / 6));

    if (
      !state.bufferCanvas ||
      state.pixelWidth !== targetPixelWidth ||
      state.pixelHeight !== targetPixelHeight
    ) {
      state.pixelWidth = targetPixelWidth;
      state.pixelHeight = targetPixelHeight;

      state.bufferCanvas = document.createElement("canvas");
      state.bufferCanvas.width = targetPixelWidth;
      state.bufferCanvas.height = targetPixelHeight;
      state.bufferCtx = state.bufferCanvas.getContext("2d", { alpha: false });
      state.imageData = state.bufferCtx.createImageData(targetPixelWidth, targetPixelHeight);

      state.balls = Array.from({ length: 8 }, () => createBall(targetPixelWidth, targetPixelHeight));
    }

    const { pixelWidth, pixelHeight, balls, imageData, bufferCtx, bufferCanvas } = state;

    for (const ball of balls) {
      ball.x += ball.vx * delta * 60;
      ball.y += ball.vy * delta * 60;

      if (ball.x < 0 || ball.x > pixelWidth) {
        ball.vx *= -1;
        ball.x = Math.max(0, Math.min(pixelWidth, ball.x));
      }

      if (ball.y < 0 || ball.y > pixelHeight) {
        ball.vy *= -1;
        ball.y = Math.max(0, Math.min(pixelHeight, ball.y));
      }
    }

    const data = imageData.data;

    for (let py = 0; py < pixelHeight; py += 1) {
      for (let px = 0; px < pixelWidth; px += 1) {
        let field = 0;

        for (const ball of balls) {
          const dx = px - ball.x;
          const dy = py - ball.y;
          field += (ball.radius * ball.radius) / (dx * dx + dy * dy + 8);
        }

        const index = (py * pixelWidth + px) * 4;

        if (field > 1.65) {
          data[index + 0] = 255;
          data[index + 1] = 173;
          data[index + 2] = 62;
          data[index + 3] = 255;
        } else if (field > 1.25) {
          data[index + 0] = 215;
          data[index + 1] = 98;
          data[index + 2] = 168;
          data[index + 3] = 255;
        } else if (field > 0.92) {
          data[index + 0] = 92;
          data[index + 1] = 78;
          data[index + 2] = 158;
          data[index + 3] = 255;
        } else {
          data[index + 0] = 23;
          data[index + 1] = 16;
          data[index + 2] = 41;
          data[index + 3] = 255;
        }
      }
    }

    bufferCtx.putImageData(imageData, 0, 0);

    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(bufferCanvas, 0, 0, width, height);

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "rgba(11, 6, 20, 0.22)";
    for (let y = 0; y < height; y += 4) {
      ctx.fillRect(0, y, width, 1);
    }
  }, []);

  const canvasRef = useRafCanvas({ draw, fps: 24 });

  return <canvas className="effect-canvas effect-canvas--pixel" ref={canvasRef} />;
}
