import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Code2, Menu, Waves, X } from "lucide-react";
import InteractiveShowcase from "./components/InteractiveShowcase";
import ScrollStoryDemo from "./components/ScrollStoryDemo";
import LiquidAtmosphere from "./components/LiquidAtmosphere";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  { id: "all", label: "Todos" },
  { id: "hero", label: "Hero & atmosfera" },
  { id: "scroll", label: "Scroll storytelling" },
  { id: "type", label: "Tipografia" },
  { id: "interaction", label: "Interações" },
];

const experiments = [
  { number: "01", title: "Cinematic entrance", category: "hero", tag: "GSAP · Timeline", description: "Entrada em camadas com imagem, luz, título e chamada para ação.", level: "Intermediário" },
  { number: "02", title: "Scroll reveal", category: "scroll", tag: "GSAP · ScrollTrigger", description: "Conteúdo revelado no ritmo da navegação, sem bloquear a rolagem.", level: "Iniciante" },
  { number: "03", title: "Parallax layers", category: "hero", tag: "CSS · GSAP", description: "Profundidade sutil entre fotografia, atmosfera e conteúdo.", level: "Intermediário" },
  { number: "04", title: "Text choreography", category: "type", tag: "GSAP · Typography", description: "Tipografia com entrada sequenciada e hierarquia visual.", level: "Intermediário" },
  { number: "05", title: "Magnetic interaction", category: "interaction", tag: "Pointer · Motion", description: "Microinteração de cursor com movimento limitado e acessível.", level: "Avançado" },
  { number: "06", title: "Pinned destination story", category: "scroll", tag: "GSAP · ScrollTrigger", description: "Narrativa de destino em cenas conectadas por rolagem.", level: "Avançado" },
];

function App() {
  const heroRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro.fromTo(".eyebrow, .hero-copy h1, .hero-description, .hero-actions",
        { y: 28, opacity: 0, filter: "blur(8px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1, stagger: 0.14, clearProps: "filter" }
      );
      gsap.to(".hero-image", {
        scale: 1.08, yPercent: 8, ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 0.6 }
      });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.fromTo(element, { y: 34, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true }
        });
      });
    }, document.body);
    return () => ctx.revert();
  }, [reducedMotion]);

  const filtered = active === "all" ? experiments : experiments.filter((item) => item.category === active);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Gabi Motion Lab início">
          <span className="brand-mark"><Waves size={18} /></span>
          <span>GABI<span className="brand-light">MOTION LAB</span></span>
        </a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#lab" onClick={() => setMenuOpen(false)}>Laboratório</a>
          <a href="#live-lab" onClick={() => setMenuOpen(false)}>Demos ao vivo</a>
          <a href="#method" onClick={() => setMenuOpen(false)}>Método</a>
          <a href="https://github.com/Gabi05p/gabi-motion-lab." target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13}/></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero" id="top" ref={heroRef}>
        <div className="hero-image" />
        <div className="hero-vignette" />
        <div className="hero-grain" />
        <div className="hero-content">
          <div className="eyebrow"><span className="status-dot" /> CREATIVE FRONTEND / FIELD NOTES 001</div>
          <div className="hero-copy">
            <h1>Motion that<br/><em>moves</em> people.</h1>
            <p className="hero-description">Um laboratório de experiências digitais, animações e narrativas visuais para transformar sites em jornadas memoráveis.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#lab">Explorar laboratório <ArrowUpRight size={16}/></a>
              <a className="text-link" href="#method">Conhecer o método</a>
            </div>
          </div>
        </div>
        <div className="hero-bottom"><span>DESIGN · MOTION · ENGINEERING</span><a href="#lab">SCROLL TO EXPLORE <ArrowDown size={14}/></a><span>BRASIL / 2026</span></div>
      </section>

      <section className="intro section-wrap">
        <div className="section-kicker reveal">01 / INTENÇÃO</div>
        <div className="intro-grid reveal">
          <h2>Não é sobre<br/><span>animar tudo.</span></h2>
          <div><p className="intro-lead">É sobre dar ritmo, profundidade e intenção a cada interação.</p><p className="muted">Cada efeito precisa valorizar o destino, orientar o visitante ou tornar a experiência mais clara. Movimento sem propósito é só ruído.</p></div>
        </div>
      </section>

      <section className="lab-section section-wrap" id="lab">
        <div className="section-heading reveal">
          <div><div className="section-kicker">02 / EXPERIMENTOS</div><h2>Motion library<span className="accent">.</span></h2></div>
          <p>Uma coleção crescente de padrões para estudar, adaptar e reutilizar.</p>
        </div>
        <div className="filters" role="group" aria-label="Filtrar experimentos">
          {categories.map((category) => <button key={category.id} className={active === category.id ? "filter active" : "filter"} onClick={() => setActive(category.id)}>{category.label}</button>)}
        </div>
        <div className="experiment-grid">
          {filtered.map((item) => <article className="experiment-card reveal" key={item.number}>
            <div className="card-top"><span>{item.number} / 06</span><span className="card-level">{item.level}</span></div>
            <div className="card-art"><div className={"art-orbit art-" + item.category}><span/><span/><span/></div><span className="art-index">{item.number}</span><ArrowUpRight className="card-arrow" size={20}/></div>
            <div className="card-info"><span className="card-tag">{item.tag}</span><h3>{item.title}</h3><p>{item.description}</p></div>
          </article>)}
        </div>
      </section>

      <InteractiveShowcase />
      <ScrollStoryDemo />
      <LiquidAtmosphere />

      <section className="manifesto">
        <div className="manifesto-inner reveal"><span className="section-kicker">03 / PRINCÍPIO</span><h2>Make it feel.<br/><em>Make it fast.</em></h2><p>Uma experiência premium também precisa ser leve, acessível e confiável.</p></div>
      </section>

      <section className="method section-wrap" id="method">
        <div className="section-heading reveal"><div><div className="section-kicker">04 / PROCESSO</div><h2>Do reference<br/>ao resultado<span className="accent">.</span></h2></div><p>Um fluxo de trabalho consistente para cada novo efeito.</p></div>
        <div className="method-list">
          {[["01","Research","Encontrar referências e entender o comportamento."],["02","Deconstruct","Identificar timing, gatilhos, camadas e tecnologia."],["03","Build","Implementar com componentes isolados e código limpo."],["04","Optimize","Testar mobile, acessibilidade e performance."]].map(([n,t,d]) => <div className="method-row reveal" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p><Code2 size={17}/></div>)}
        </div>
      </section>

      <footer className="footer"><a className="brand" href="#top"><span className="brand-mark"><Waves size={18}/></span><span>GABI<span className="brand-light">MOTION LAB</span></span></a><span>INDEPENDENT MOTION DESIGN LAB · 2026</span><a href="https://github.com/Gabi05p/gabi-motion-lab." target="_blank" rel="noreferrer">SOURCE CODE <ArrowUpRight size={13}/></a></footer>
    </main>
  );
}
export default App;
