import { useEffect, useRef } from "react";

const FRAME_INTERVAL = 33;

const VS_SOURCE = `
  attribute vec2 a_position;
  varying vec2 v_position;

  void main() {
    gl_Position = vec4(a_position, 0, 1);
    v_position = a_position;
  }
`;

const FS_SOURCE = `
  precision mediump float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform float u_isDark;
  uniform float u_fadeTop;
  uniform float u_dpr;
  uniform float u_hover;

  varying vec2 v_position;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    ) * 2.0 - 1.0;
  }

  float blobInfluence(vec2 p, vec2 center, vec2 stretch, float radius) {
    vec2 d = (p - center) / stretch;
    float r2 = dot(d, d) / (radius * radius);
    float influence = max(0.0, 1.0 - r2);
    return influence * influence * influence;
  }

  vec2 risingLayer(vec2 p, float time, float seed, float xRange, float yStart, float ySpan) {
    float sum = 0.0;
    float accentSum = 0.0;

    for (int i = 0; i < 13; i++) {
      float fi = float(i);
      float id = fi + seed * 37.17;

      float phase = hash(vec2(id, seed + 0.7));
      float speed = mix(0.22, 0.56, hash(vec2(id, seed + 1.9)));
      float yPos = yStart + mod(phase * ySpan + time * speed, ySpan);

      float xCenter = mix(-xRange, xRange, hash(vec2(id, seed + 3.3)));
      float wobbleFreq = mix(0.45, 1.6, hash(vec2(id, seed + 4.7)));
      float wobbleAmp = xRange * mix(0.03, 0.16, hash(vec2(id, seed + 6.1)));
      xCenter += sin(time * wobbleFreq + phase * 6.28318) * wobbleAmp;

      float radius = mix(0.095, 0.24, hash(vec2(id, seed + 8.2)));
      vec2 stretch = vec2(1.0, mix(0.9, 1.35, hash(vec2(id, seed + 9.7))));

      float contrib = blobInfluence(p, vec2(xCenter, yPos), stretch, radius);
      sum += contrib;

      float isAccent = step(0.88, hash(vec2(id, seed + 12.4)));
      float blobDelay = hash(vec2(id, seed + 15.1)) * 0.78;
      float blobVisible = smoothstep(blobDelay, blobDelay + 0.24, u_hover);
      accentSum += contrib * isAccent * blobVisible;
    }

    float accentWeight = sum > 0.0 ? accentSum / sum : 0.0;
    return vec2(sum, accentWeight);
  }

  float coolingLayer(vec2 p, float time, float seed) {
    float sum = 0.0;

    for (int i = 0; i < 10; i++) {
      float fi = float(i);
      float id = fi + seed * 19.3;

      float phase = hash(vec2(id, seed + 1.0));
      float speed = mix(0.13, 0.35, hash(vec2(id, seed + 2.4)));
      float yPos = -0.3 + mod(phase * 3.1 - time * speed + 3.1, 3.1);

      float side = mix(-1.0, 1.0, step(0.5, hash(vec2(id, seed + 4.2))));
      float xCenter = side * mix(0.46, 1.04, hash(vec2(id, seed + 5.8)));
      float wobble = sin(time * mix(0.35, 1.1, hash(vec2(id, seed + 7.1))) + phase * 6.28318);
      xCenter += wobble * 0.06;

      float radius = mix(0.06, 0.16, hash(vec2(id, seed + 8.6)));
      vec2 stretch = vec2(1.0, mix(0.74, 1.08, hash(vec2(id, seed + 10.3))));

      sum += blobInfluence(p, vec2(xCenter, yPos), stretch, radius);
    }

    return sum;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float y = mix(uv.y, 1.0 - uv.y, u_fadeTop);

    vec2 chamber = vec2((uv.x - 0.5) * 2.45, y * 2.85 - 0.24);

    vec3 lightBgTop = vec3(0.2, 0.06, 0.12);
    vec3 lightBgBottom = vec3(0.05, 0.01, 0.03);

    vec3 darkBgTop = vec3(0.14, 0.03, 0.1);
    vec3 darkBgBottom = vec3(0.02, 0.0, 0.02);

    vec3 lightLavaShadow = vec3(0.38, 0.06, 0.03);
    vec3 lightLavaCore = vec3(0.94, 0.32, 0.06);
    vec3 lightLavaHot = vec3(1.0, 0.8, 0.35);

    vec3 darkLavaShadow = vec3(0.28, 0.04, 0.03);
    vec3 darkLavaCore = vec3(1.0, 0.39, 0.13);
    vec3 darkLavaHot = vec3(1.0, 0.86, 0.46);

    vec3 lightAccent = vec3(1.0, 0.28, 0.64);
    vec3 darkAccent = vec3(1.0, 0.38, 0.73);

    vec3 bgTop = mix(lightBgTop, darkBgTop, u_isDark);
    vec3 bgBottom = mix(lightBgBottom, darkBgBottom, u_isDark);

    vec3 lavaShadow = mix(lightLavaShadow, darkLavaShadow, u_isDark);
    vec3 lavaCore = mix(lightLavaCore, darkLavaCore, u_isDark);
    vec3 lavaHot = mix(lightLavaHot, darkLavaHot, u_isDark);
    vec3 accentColor = mix(lightAccent, darkAccent, u_isDark);

    vec2 riseA = risingLayer(chamber, u_time * 0.64, 1.7, 1.05, -0.36, 3.25);
    vec2 riseB = risingLayer(chamber + vec2(0.06, 0.16), u_time * 0.49, 6.3, 0.92, -0.42, 3.3);
    vec2 riseC = risingLayer(chamber * vec2(1.02, 1.08), u_time * 0.37, 12.7, 0.82, -0.46, 3.35);

    float coolDrops = coolingLayer(chamber, u_time * 0.5, 9.2);

    float heaterPulse = exp(-9.6 * y) * (0.55 + 0.45 * sin(u_time * 3.1 + chamber.x * 6.8));

    float field = riseA.x * 0.93 + riseB.x * 0.74 + riseC.x * 0.58;
    field += coolDrops * 0.24;
    field += heaterPulse * 0.24;

    float sideMask = smoothstep(1.2, 0.3, abs(chamber.x));
    field *= mix(0.46, 1.0, sideMask);

    float topCool = 1.0 - smoothstep(0.72, 0.96, y);
    float bottomMask = smoothstep(0.0, 0.12, y);
    field *= bottomMask * topCool;

    field += smoothstep(0.0, 0.2, y) * 0.04 * sin(u_time * 4.0 + chamber.x * 13.0);

    float aaWidth = 0.006 / max(u_dpr, 1.0);

    float blobMask = smoothstep(0.63 - aaWidth, 0.63 + aaWidth, field);
    float coreMask = smoothstep(0.9 - aaWidth, 0.9 + aaWidth, field);
    float hotMask = smoothstep(1.17 - aaWidth, 1.17 + aaWidth, field);

    float glowMask = smoothstep(0.34, 0.82, field) * (1.0 - blobMask);

    vec3 bg = mix(bgBottom, bgTop, pow(y, 0.72));
    float grain = noise(vec2(uv.x * 16.0, y * 12.0 + u_time * 0.13));
    bg += grain * 0.02;

    float thermal = clamp((0.42 - y) * 1.55 + coreMask * 0.5 + hotMask * 0.35, 0.0, 1.0);

    vec3 lava = mix(lavaShadow, lavaCore, coreMask);
    lava = mix(lava, lavaHot, hotMask);
    lava = mix(lava, lavaHot, thermal * 0.55);

    float accent = max(riseA.y, max(riseB.y, riseC.y));
    float accentMask = step(0.5, accent) * u_hover;
    lava = mix(lava, accentColor, accentMask * (0.25 + 0.75 * hotMask));

    vec3 color = mix(bg, lava, blobMask);

    vec3 glowColor = mix(lavaCore, lavaHot, 0.72);
    color += glowColor * glowMask * (0.8 + 0.35 * u_hover);

    float flareLeft = exp(-85.0 * pow(uv.x - 0.1, 2.0));
    float flareRight = exp(-130.0 * pow(uv.x - 0.88, 2.0));
    float glassFlares = (flareLeft + flareRight * 0.65) * (0.28 + (1.0 - y) * 0.22);
    color += vec3(1.0, 0.63, 0.35) * glassFlares * 0.12;

    float vignette = smoothstep(1.22, 0.24, length((uv - 0.5) * vec2(1.6, 1.02)));
    color *= mix(0.8, 1.0, vignette);

    gl_FragColor = vec4(color, 1.0);
  }
`;

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) {
    return null;
  }

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }

  return shader;
}

function getIsDark() {
  const theme = document.documentElement.getAttribute("data-theme");
  if (theme === "dark") return 1.0;
  if (theme === "light") return 0.0;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? 1.0 : 0.0;
}

function getEffectiveDpr() {
  const dpr = window.devicePixelRatio;
  return dpr <= 1 ? 1.5 : dpr;
}

export default function HeaderWaterEffect() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;

    if (!container || !canvas) {
      return undefined;
    }

    const gl = canvas.getContext("webgl", { antialias: true });
    if (!gl) {
      return undefined;
    }

    const vs = createShader(gl, gl.VERTEX_SHADER, VS_SOURCE);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, FS_SOURCE);
    if (!vs || !fs) {
      return undefined;
    }

    const program = gl.createProgram();
    if (!program) {
      return undefined;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      return undefined;
    }

    gl.useProgram(program);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const positionLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

    const resolutionLoc = gl.getUniformLocation(program, "u_resolution");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const isDarkLoc = gl.getUniformLocation(program, "u_isDark");
    const fadeTopLoc = gl.getUniformLocation(program, "u_fadeTop");
    const dprLoc = gl.getUniformLocation(program, "u_dpr");
    const hoverLoc = gl.getUniformLocation(program, "u_hover");

    gl.uniform1f(fadeTopLoc, 0.0);

    let hoverTarget = 0;
    let hoverValue = 0;
    let needsResize = true;
    let isPageVisible = !document.hidden;
    let isCanvasVisible = true;

    const startTime = performance.now();
    let lastFrameTime = 0;
    let currentDpr = window.devicePixelRatio;
    let animationFrame = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === canvas) {
            isCanvasVisible = entry.isIntersecting;
          }
        }
      },
      { threshold: 0 }
    );

    const render = (timestamp) => {
      if (!isPageVisible || !isCanvasVisible) {
        animationFrame = requestAnimationFrame(render);
        return;
      }

      if (timestamp - lastFrameTime < FRAME_INTERVAL) {
        animationFrame = requestAnimationFrame(render);
        return;
      }

      lastFrameTime = timestamp;

      const elapsed = (performance.now() - startTime) / 1000.0;
      const isDark = getIsDark();
      const newDpr = window.devicePixelRatio;

      if (newDpr !== currentDpr) {
        currentDpr = newDpr;
        needsResize = true;
      }

      const effectiveDpr = getEffectiveDpr();
      if (needsResize) {
        canvas.width = canvas.offsetWidth * effectiveDpr;
        canvas.height = canvas.offsetHeight * effectiveDpr;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(resolutionLoc, canvas.width, canvas.height);
        needsResize = false;
      }

      const deltaTime = FRAME_INTERVAL / 1000.0;
      const hoverSpeed = 1.0 / 2.65;

      if (hoverTarget > hoverValue) {
        hoverValue = Math.min(hoverTarget, hoverValue + deltaTime * hoverSpeed);
      } else if (hoverTarget < hoverValue) {
        hoverValue = Math.max(hoverTarget, hoverValue - deltaTime * hoverSpeed);
      }

      gl.uniform1f(timeLoc, elapsed);
      gl.uniform1f(isDarkLoc, isDark);
      gl.uniform1f(dprLoc, effectiveDpr);
      gl.uniform1f(hoverLoc, hoverValue);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      animationFrame = requestAnimationFrame(render);
    };

    const handleMouseEnter = () => {
      hoverTarget = 1;
    };

    const handleMouseLeave = () => {
      hoverTarget = 0;
    };

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
    };

    const handleResize = () => {
      needsResize = true;
    };

    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", handleResize);

    observer.observe(canvas);
    animationFrame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();

      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", handleResize);

      gl.deleteBuffer(positionBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div className="header-image header-image--lava" ref={containerRef}>
      <canvas id="header-canvas" ref={canvasRef} />
    </div>
  );
}
