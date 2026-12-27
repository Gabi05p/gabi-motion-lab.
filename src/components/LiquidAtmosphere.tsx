import { useEffect, useRef, useState } from "react";
import { Copy, Pause, Play, Waves } from "lucide-react";

const vertexShader = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const fragmentShader = `
precision mediump float;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uPointer;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), f.x),
             mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), f.x), f.y);
}
void main() {
  vec2 uv = vUv;
  float t = uTime * 0.22;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  float pointer = exp(-length(uv-uPointer)*5.0);
  float waveA = sin(p.x*5.0 + t*1.7 + sin(p.y*4.0-t)*0.8);
  float waveB = sin(p.y*8.0 - t*1.25 + p.x*2.0);
  float waveC = sin((p.x+p.y)*11.0 + t*0.8);
  float displacement = (waveA*0.025 + waveB*0.012 + waveC*0.006) * (0.5 + pointer*0.5);
  vec2 q = uv + vec2(displacement, displacement*0.7);
  float depth = smoothstep(0.9, 0.05, uv.y + displacement*2.0);
  float caustic = pow(max(0.0, sin(noise(q*vec2(18.0,12.0)+t)*8.0 + waveA*1.7)), 12.0);
  float shimmer = pow(max(0.0, sin((q.x*17.0 + q.y*11.0 + noise(q*9.0+t)*2.0)*3.14159)), 18.0);
  vec3 deep = vec3(0.012, 0.12, 0.16);
  vec3 teal = vec3(0.035, 0.39, 0.39);
  vec3 sunlit = vec3(0.43, 0.72, 0.62);
  vec3 color = mix(deep, teal, smoothstep(0.05,0.92,uv.y + waveB*0.035));
  color = mix(color, sunlit, caustic*0.32 + shimmer*0.12);
  color += vec3(0.08,0.16,0.13) * depth * 0.16;
  float vignette = smoothstep(0.95, 0.18, length((uv-0.5)*vec2(1.1,1.0)));
  color *= 0.72 + vignette*0.28;
  gl_FragColor = vec4(color, 1.0);
}`;

const snippet = `// WebGL water study: animated fragment shader
const t = time * 0.22;
const waveA = sin(p.x * 5.0 + t * 1.7 + sin(p.y * 4.0 - t) * 0.8);
const waveB = sin(p.y * 8.0 - t * 1.25 + p.x * 2.0);
const distortion = waveA * 0.025 + waveB * 0.012;
// Distort UVs, then layer caustic highlights over deep teal water.`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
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

export default function LiquidAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!gl) {
      setFallback(true);
      return;
    }
    const vs = compile(gl, gl.VERTEX_SHADER, vertexShader);
    const fs = compile(gl, gl.FRAGMENT_SHADER, fragmentShader);
    if (!vs || !fs) {
      setFallback(true);
      return;
    }
    const program = gl.createProgram();
    if (!program) {
      setFallback(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const timeLocation = gl.getUniformLocation(program, "uTime");
    const resolutionLocation = gl.getUniformLocation(program, "uResolution");
    const pointerLocation = gl.getUniformLocation(program, "uPointer");
    let frame = 0;
    let elapsed = 0;
    let previous = 0;
    let pointer = [0.5, 0.5];
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width*dpr));
      canvas.height = Math.max(1, Math.floor(rect.height*dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
    };
    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = [(event.clientX-rect.left)/rect.width, 1-(event.clientY-rect.top)/rect.height];
    };
    const render = (now: number) => {
      if (!pausedRef.current && !reduced) elapsed += Math.min((now-previous)/1000, 0.04);
      previous = now;
      gl.uniform1f(timeLocation, elapsed);
      gl.uniform2f(pointerLocation, pointer[0], pointer[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!reduced) frame = requestAnimationFrame(render);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", move, { passive: true });
    if (!reduced) frame = requestAnimationFrame(render);
    else render(0);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", move);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="liquid-section section-wrap" id="liquid-atmosphere">
      <div className="section-heading reveal">
        <div><div className="section-kicker">05 / WEBGL EXPERIMENT</div><h2>Liquid<br/>atmosphere<span className="accent">.</span></h2></div>
        <p>Um estudo de água em tempo real: distorção de ondas, luz refratada e profundidade em um shader leve.</p>
      </div>
      <div className={`liquid-demo ${fallback ? "liquid-fallback" : ""}`}>
        <canvas ref={canvasRef} aria-label="Simulação abstrata de água em movimento" />
        {fallback && <div className="liquid-fallback-waves" />}
        <div className="liquid-overlay">
          <span><Waves size={14}/> FIELD STUDY 005 · WEBGL</span>
          <h3>Where the<br/><em>water moves.</em></h3>
          <p>Movimento, luz e profundidade — renderizados em tempo real.</p>
          <button onClick={() => setPaused(!paused)}><span>{paused ? <Play size={14}/> : <Pause size={14}/>}</span>{paused ? "Retomar movimento" : "Pausar movimento"}</button>
        </div>
        <div className="liquid-coordinate">01°27' S — 48°30' W</div>
      </div>
      <div className="liquid-meta"><span>RENDER: WEBGL FRAGMENT SHADER</span><span>FALLBACK CSS · REDUCED MOTION READY</span><button onClick={() => setShowCode(!showCode)}>{showCode ? "Fechar código" : "Ver lógica do efeito"}</button></div>
      {showCode && <div className="liquid-code"><div><span className="demo-label">GLSL / FRAGMENT SHADER</span><button className="copy-code" onClick={handleCopy}><Copy size={13}/>{copied ? "Copiado" : "Copiar trecho"}</button></div><pre><code>{snippet}</code></pre><p>O trecho mostra a base da distorção. A demonstração completa também configura canvas, uniforms, resize e ciclo de renderização.</p></div>}
    </section>
  );
}
