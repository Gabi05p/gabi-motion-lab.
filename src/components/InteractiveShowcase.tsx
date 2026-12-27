import { useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { ArrowUpRight, Play, RotateCcw, Waves, Sparkles, Code2, Copy, Check, X } from "lucide-react";

const snippets: Record<string, string> = {
  water: `.water {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}
.wave {
  position: absolute;
  left: -20%;
  width: 140%;
  height: 120px;
  border-radius: 46% 54% 0 0 / 18% 24% 0 0;
  animation: drift 9s ease-in-out infinite alternate;
}
@keyframes drift {
  from { transform: translateX(-3%) rotate(-3deg); }
  to { transform: translateX(3%) rotate(2deg); }
}`,
  type: `.title span {
  display: inline-block;
  transform: translateY(110%);
  opacity: 0;
  transition: transform .9s cubic-bezier(.2,.8,.2,1),
              opacity .7s;
}
.title.is-visible span {
  transform: translateY(0);
  opacity: 1;
}`,
  image: `.image-reveal {
  overflow: hidden;
  clip-path: inset(0 48% 0 0);
  transition: clip-path .25s ease;
}
/* Atualize a variável --split
   com o valor de um input range. */
.image-reveal {
  clip-path: inset(0 calc(100% - var(--split)) 0 0);
}`,
  magnetic: `const moveMagnet = (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - rect.left - rect.width / 2) * .22;
  const y = (event.clientY - rect.top - rect.height / 2) * .22;
  setPosition({ x, y });
};

<button
  onPointerMove={moveMagnet}
  onPointerLeave={() => setPosition({ x: 0, y: 0 })}
  style={{ transform: \`translate3d(\${position.x}px, \${position.y}px, 0)\` }}
>
  Explore
</button>`
};

export default function InteractiveShowcase() {
  const [revealed, setRevealed] = useState(false);
  const [waveActive, setWaveActive] = useState(true);
  const [split, setSplit] = useState(52);
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });
  const [activeCode, setActiveCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const magneticRef = useRef<HTMLButtonElement>(null);

  function moveMagnet(event: PointerEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setMagnet({
      x: (event.clientX - rect.left - rect.width / 2) * 0.22,
      y: (event.clientY - rect.top - rect.height / 2) * 0.22,
    });
  }

  function resetMagnet() { setMagnet({ x: 0, y: 0 }); }

  async function copySnippet() {
    if (!activeCode) return;
    try {
      await navigator.clipboard.writeText(snippets[activeCode]);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="live-lab section-wrap" id="live-lab">
      <div className="section-heading reveal">
        <div><div className="section-kicker">03 / TESTE AO VIVO</div><h2>Feel the motion<span className="accent">.</span></h2></div>
        <p>Interaja com os efeitos, abra o código e leve os padrões para seus projetos.</p>
      </div>

      <div className="live-grid">
        <article className="live-card live-water">
          <div className="live-card-head"><span>01 — WATER ATMOSPHERE</span><span>CSS / SVG</span></div>
          <div className={waveActive ? "water-stage is-moving" : "water-stage paused"}>
            <div className="water-sun" /><div className="water-horizon" />
            <div className="wave wave-back" /><div className="wave wave-mid" /><div className="wave wave-front" />
            <div className="water-copy"><span>EXPLORE THE UNKNOWN</span><strong>Let the<br/><i>tide</i> lead.</strong></div>
          </div>
          <div className="live-card-foot"><p>Camadas de ondas criam uma atmosfera viva sem vídeo pesado.</p><button className="mini-action" onClick={() => setWaveActive(!waveActive)}>{waveActive ? "Pausar ondas" : "Mover ondas"} <Waves size={14}/></button></div>
          <div className="live-code-action"><button onClick={() => setActiveCode(activeCode === "water" ? null : "water")}><Code2 size={14}/> {activeCode === "water" ? "Fechar código" : "Ver código"}</button></div>
        </article>

        <article className="live-card">
          <div className="live-card-head"><span>02 — TYPE REVEAL</span><span>CSS / STATE</span></div>
          <div className="type-stage">
            <div className={revealed ? "type-word shown" : "type-word"}><span>Discover</span><em>more.</em></div>
            <span className="type-caption">EVERY PLACE HAS A STORY</span>
            <button className="replay-button" onClick={() => { setRevealed(false); window.setTimeout(() => setRevealed(true), 80); }}><Play size={13} fill="currentColor"/> {revealed ? "Repetir animação" : "Revelar texto"}</button>
          </div>
          <div className="live-card-foot"><p>Máscara e deslocamento para apresentar destinos com ritmo.</p><span className="demo-label">ENTRADA EM CAMADAS</span></div>
          <div className="live-code-action"><button onClick={() => setActiveCode(activeCode === "type" ? null : "type")}><Code2 size={14}/> {activeCode === "type" ? "Fechar código" : "Ver código"}</button></div>
        </article>

        <article className="live-card">
          <div className="live-card-head"><span>03 — IMAGE REVEAL</span><span>RANGE / CLIP-PATH</span></div>
          <div className="compare-stage" style={{ "--split": split + "%" } as CSSProperties}>
            <img className="compare-base" src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85" alt="Paisagem de montanhas e lago" />
            <div className="compare-overlay"><img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85" alt="Lago alpino cercado por montanhas" /></div>
            <div className="compare-line"><span>DRAG</span></div>
            <span className="compare-label before">BEFORE</span><span className="compare-label after">AFTER</span>
          </div>
          <div className="compare-control"><label htmlFor="image-split">Mover comparação</label><input id="image-split" type="range" min="5" max="95" value={split} onChange={e => setSplit(Number(e.target.value))}/><button aria-label="Resetar comparação" onClick={() => setSplit(52)}><RotateCcw size={14}/></button></div>
          <div className="live-card-foot"><p>Revelação por recorte para comparar imagens e contar histórias.</p><span className="demo-label">INTERAÇÃO DIRETA</span></div>
          <div className="live-code-action"><button onClick={() => setActiveCode(activeCode === "image" ? null : "image")}><Code2 size={14}/> {activeCode === "image" ? "Fechar código" : "Ver código"}</button></div>
        </article>

        <article className="live-card">
          <div className="live-card-head"><span>04 — MAGNETIC CTA</span><span>POINTER</span></div>
          <div className="magnetic-stage">
            <div className="magnetic-orbit orbit-one"/><div className="magnetic-orbit orbit-two"/>
            <button ref={magneticRef} className="magnetic-button" onPointerMove={moveMagnet} onPointerLeave={resetMagnet} style={{ transform: `translate3d(${magnet.x}px, ${magnet.y}px, 0)` }}>
              <span>Explore now</span><ArrowUpRight size={18}/>
            </button>
            <span className="magnetic-hint"><Sparkles size={12}/> MOVE YOUR POINTER</span>
          </div>
          <div className="live-card-foot"><p>CTA que acompanha levemente o cursor sem perder o controle.</p><span className="demo-label">MICROINTERAÇÃO</span></div>
          <div className="live-code-action"><button onClick={() => setActiveCode(activeCode === "magnetic" ? null : "magnetic")}><Code2 size={14}/> {activeCode === "magnetic" ? "Fechar código" : "Ver código"}</button></div>
        </article>
      </div>

      {activeCode && (
        <div className="code-panel">
          <div className="code-panel-head"><div><span className="section-kicker">CÓDIGO DO EXPERIMENTO</span><strong>{({ water: "Water atmosphere", type: "Type reveal", image: "Image reveal", magnetic: "Magnetic CTA" } as Record<string, string>)[activeCode]}</strong></div><button className="code-close" onClick={() => setActiveCode(null)} aria-label="Fechar código"><X size={18}/></button></div>
          <pre><code>{snippets[activeCode]}</code></pre>
          <button className="copy-code" onClick={copySnippet}>{copied ? <Check size={15}/> : <Copy size={15}/>} {copied ? "Código copiado" : "Copiar código"}</button>
          <p className="code-note">Trecho demonstrativo para estudo. Ajuste seletores, conteúdo e responsividade antes de usar em produção.</p>
        </div>
      )}
    </section>
  );
}
