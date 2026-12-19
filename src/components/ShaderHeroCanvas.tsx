import { useEffect, useRef, useState } from "react";

interface ShaderHeroCanvasProps {
  className?: string;
  intensity?: number;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_pointer;
  uniform float u_intensity;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 st = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
    vec2 ptr = (u_pointer - 0.5) * 1.1;

    float t = u_time * 0.14;
    vec2 q = vec2(fbm(st + vec2(0.0, t)), fbm(st + vec2(5.2, 1.3 - t * 0.7)));
    vec2 r = vec2(
      fbm(st + 2.4 * q + ptr * 0.6 + vec2(1.7, 9.2) + 0.18 * t),
      fbm(st + 2.4 * q - ptr * 0.4 + vec2(8.3, 2.8) + 0.15 * t)
    );

    float field = fbm(st * 1.15 + 1.8 * r);
    float ribbon = smoothstep(0.32, 0.88, field);

    float distPtr = length(st - ptr * 0.75);
    float glow = exp(-distPtr * 2.35) * 0.52;

    vec3 obsidian = vec3(0.02, 0.024, 0.032);
    vec3 deepSlate = vec3(0.045, 0.068, 0.125);
    vec3 cobalt = vec3(0.145, 0.388, 0.922);
    vec3 silver = vec3(0.80, 0.86, 0.97);

    vec3 col = mix(obsidian, deepSlate, clamp(field * 1.2, 0.0, 1.0));
    col += cobalt * pow(ribbon, 2.1) * 0.48 * u_intensity;
    col += cobalt * glow * 0.65 * u_intensity;

    float specular = smoothstep(0.76, 0.94, field) * 0.22 * u_intensity;
    col += silver * specular;

    float vignette = 1.0 - smoothstep(0.35, 1.15, length(uv - 0.5) * 1.28);
    col *= (0.65 + 0.35 * vignette);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function ShaderHeroCanvas({ className = "", intensity = 1 }: ShaderHeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const gl =
      canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" }) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);

    if (!gl) {
      setFallbackActive(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setFallbackActive(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallbackActive(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      setFallbackActive(true);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const ptrLoc = gl.getUniformLocation(program, "u_pointer");
    const intLoc = gl.getUniformLocation(program, "u_intensity");

    gl.useProgram(program);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    let width = 1;
    let height = 1;
    const targetPtr = { x: 0.62, y: 0.48 };
    const currentPtr = { x: 0.62, y: 0.48 };
    let rafId = 0;
    let inView = true;
    const startTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.floor((parent?.clientWidth || window.innerWidth) * dpr));
      height = Math.max(1, Math.floor((parent?.clientHeight || 600) * dpr));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    };

    const drawFrame = (now: number) => {
      const elapsed = reducedMotion ? 1.6 : (now - startTime) / 1000;
      currentPtr.x += (targetPtr.x - currentPtr.x) * 0.05;
      currentPtr.y += (targetPtr.y - currentPtr.y) * 0.05;

      gl.uniform2f(resLoc, width, height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(ptrLoc, currentPtr.x, currentPtr.y);
      gl.uniform1f(intLoc, intensity);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const renderLoop = (now: number) => {
      if (!inView) return;
      drawFrame(now);
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetPtr.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      targetPtr.y = 1 - Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        inView = visible;
        if (visible && !reducedMotion) {
          window.cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(renderLoop);
        }
      },
      { threshold: 0.01 }
    );

    resize();
    drawFrame(performance.now());
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(renderLoop);
    }

    return () => {
      inView = false;
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [intensity]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {fallbackActive ? (
        <div
          data-testid="shader-hero-canvas"
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 72% 40%, rgba(37,99,235,0.28), transparent 65%), radial-gradient(ellipse 50% 45% at 22% 72%, rgba(99,102,241,0.16), transparent 60%), #050608",
          }}
        />
      ) : (
        <canvas
          ref={canvasRef}
          data-testid="shader-hero-canvas"
          className="h-full w-full block"
        />
      )}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,6,8,0.18) 0%, rgba(5,6,8,0.42) 60%, #050608 100%)",
        }}
      />
    </div>
  );
}

export default ShaderHeroCanvas;
