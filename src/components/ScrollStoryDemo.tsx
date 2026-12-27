import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ScrollStoryDemo() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const panels = gsap.utils.toArray<HTMLElement>(".story-panel");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || window.innerWidth < 760) {
      gsap.set(panels, { clearProps: "all" });
      return;
    }
    const ctx = gsap.context(() => {
      panels.forEach((panel, index) => {
        const image = panel.querySelector(".story-image");
        const copy = panel.querySelector(".story-copy");
        gsap.fromTo(image, { scale: 1.16 }, {
          scale: 1, ease: "none",
          scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: true }
        });
        gsap.fromTo(copy, { y: 55, opacity: .25 }, {
          y: 0, opacity: 1, ease: "power2.out",
          scrollTrigger: { trigger: panel, start: "top 72%", end: "center center", scrub: .7 }
        });
      });
    }, root);
    return () => ctx.revert();
  }, { scope: root });

  return (
    <section className="scroll-story" ref={root} id="scroll-story">
      <div className="story-intro">
        <span className="section-kicker">04 / SCROLL STORYTELLING</span>
        <h2>Uma viagem.<br/><em>Três momentos.</em></h2>
        <p>Role a página e observe como imagem, texto e profundidade trabalham juntos.</p>
        <span className="story-scroll-hint"><ArrowDown size={14}/> CONTINUE DESCENDO</span>
      </div>
      <div className="story-panels">
        <article className="story-panel">
          <div className="story-image story-one"/>
          <div className="story-shade"/>
          <div className="story-copy"><span>01 — A CHEGADA</span><h3>O mundo<br/>fica para trás.</h3><p>O primeiro instante de uma experiência inesquecível.</p></div>
        </article>
        <article className="story-panel">
          <div className="story-image story-two"/>
          <div className="story-shade"/>
          <div className="story-copy"><span>02 — A DESCOBERTA</span><h3>O caminho<br/><i>é parte da história.</i></h3><p>Deixe o destino aparecer aos poucos, no ritmo da navegação.</p></div>
        </article>
        <article className="story-panel">
          <div className="story-image story-three"/>
          <div className="story-shade"/>
          <div className="story-copy"><span>03 — A MEMÓRIA</span><h3>Leve mais<br/>que fotografias.</h3><p>Feche a narrativa com emoção e uma chamada clara.</p><a href="#live-lab">Ver os efeitos <ArrowUpRight size={15}/></a></div>
        </article>
      </div>
    </section>
  );
}
