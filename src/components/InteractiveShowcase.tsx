import { useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { ArrowUpRight, Play, RotateCcw, Waves, Sparkles } from "lucide-react";

export default function InteractiveShowcase() {
  const [revealed, setRevealed] = useState(false);
  const [waveActive, setWaveActive] = useState(true);
  const [split, setSplit] = useState(52);
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });
  const magneticRef = useRef<HTMLButtonElement>(null);

  function moveMagnet(event: PointerEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setMagnet({
      x: (event.clientX - rect.left - rect.width / 2) * 0.22,
      y: (event.clientY - rect.top - rect.height / 2) * 0.22,
    });
  }

  function resetMagnet() { setMagnet({ x: 0, y: 0 }); }

  return (
    <section className="live-lab section-wrap" id="live-lab">
      <div className="section-heading reveal">
        <div><div className="section-kicker">03 / TESTE AO VIVO</div><h2>Feel the motion<span className="accent">.</span></h2></div>
        <p>Não fique só olhando. Interaja com os efeitos e perceba como cada movimento responde.</p>
      </div>

      <div className="live-grid">
        <article className="live-card live-water">
          <div className="live-card-head"><span>01 — WATER ATMOSPHERE</span><span>CSS / SVG</span></div>
          <div className={waveActive ? "water-stage is-moving" : "water-stage paused"}>
            <div className="water-sun" />
            <div className="water-horizon" />
            <div className="wave wave-back" />
            <div className="wave wave-mid" />
            <div className="wave wave-front" />
            <div className="water-copy"><span>EXPLORE THE UNKNOWN</span><strong>Let the<br/><i>tide</i> lead.</strong></div>
          </div>
          <div className="live-card-foot"><p>Camadas de ondas criam uma atmosfera viva sem vídeo pesado.</p><button className="mini-action" onClick={() => setWaveActive(!waveActive)}>{waveActive ? "Pausar ondas" : "Mover ondas"} <Waves size={14}/></button></div>
        </article>

        <article className="live-card">
          <div className="live-card-head"><span>02 — TYPE REVEAL</span><span>CSS / STATE</span></div>
          <div className="type-stage">
            <div className={revealed ? "type-word shown" : "type-word"}><span>Discover</span><em>more.</em></div>
            <span className="type-caption">EVERY PLACE HAS A STORY</span>
            <button className="replay-button" onClick={() => { setRevealed(false); window.setTimeout(() => setRevealed(true), 80); }}><Play size={13} fill="currentColor"/> {revealed ? "Repetir animação" : "Revelar texto"}</button>
          </div>
          <div className="live-card-foot"><p>Máscara e deslocamento para apresentar destinos com ritmo.</p><span className="demo-label">ENTRADA EM CAMADAS</span></div>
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
        </article>
      </div>
    </section>
  );
}
