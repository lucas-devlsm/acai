import { Link, useLocation } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Droplets,
  Factory,
  FileCheck,
  Fuel,
  Gauge,
  Globe,
  HardHat,
  Instagram,
  Landmark,
  Leaf,
  Linkedin,
  MapPin,
  Menu,
  MessageCircle,
  Route as RouteIcon,
  ShieldCheck,
  Truck,
  Users,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Quem Somos", href: "/#quem-somos" },
  { label: "Estrutura", to: "/base-terminal" as const },
  { label: "Certificações", to: "/certificacoes" as const },
  { label: "Base & Terminal", to: "/base-terminal" as const },
  { label: "Contato", href: "/#contato" },
] satisfies Array<
  | { label: string; href: string; to?: never }
  | { label: string; to: "/base-terminal" | "/certificacoes"; href?: never }
>;

const floatingIcons = [Droplets, Truck, MapPin, Fuel, RouteIcon, Factory, Gauge, Droplets, Truck, MapPin];
const brandLogoSrc = "/images/logo-acai-petroleo.png";
const truckImageSrc = "/images/caminhao-acai-petroleo.png";
const heroBaseImageSrc = "/images/hero-base-terminal.png";

function useScrollReveal() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealEls = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (reduced) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 },
    );
    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function useStickyCards() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(max-width: 767px)").matches) return;
    const groups = document.querySelectorAll<HTMLElement>("[data-sticky-group]");
    const observers: IntersectionObserver[] = [];
    groups.forEach((group) => {
      const cards = group.querySelectorAll<HTMLElement>("[data-sticky-card]");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              cards.forEach((card) => card.classList.remove("is-active"));
              entry.target.classList.add("is-active");
            }
          });
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
      );
      cards.forEach((card, index) => {
        if (index === 0) card.classList.add("is-active");
        observer.observe(card);
      });
      observers.push(observer);
    });
    return () => observers.forEach((observer) => observer.disconnect());
  }, []);
}

function useCountUp() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const counters = document.querySelectorAll<HTMLElement>("[data-count]");
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
    const run = (el: HTMLElement) => {
      const target = Number(el.dataset.count || "0");
      const suffix = el.dataset.suffix || "";
      const prefix = el.dataset.prefix || "";
      if (reduced) {
        el.textContent = `${prefix}${target}${suffix}`;
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 1500, 1);
        const value = Math.round(easeOut(progress) * target);
        el.textContent = `${prefix}${value}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 },
    );
    counters.forEach((counter) => observer.observe(counter));
    return () => observer.disconnect();
  }, []);
}

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`ap-navbar ${scrolled || open ? "is-solid" : ""}`}>
      <Link to="/" className="ap-logo" onClick={() => setOpen(false)}>
        <img src={brandLogoSrc} alt="Logo Açaí Petróleo" />
      </Link>
      <nav className="ap-navlinks" aria-label="Navegação principal">
        {navItems.map((item) =>
          item.to ? (
            <Link
              key={item.label}
              to={item.to}
              className="ap-navlink"
              activeProps={{ className: "ap-navlink is-active" }}
            >
              {item.label}
            </Link>
          ) : (
            <a key={item.label} href={item.href} className="ap-navlink">
              {item.label}
            </a>
          ),
        )}
      </nav>
      <a href="/#contato" className="ap-btn ap-btn-yellow ap-nav-cta">
        Seja um parceiro →
      </a>
      <button className="ap-menu-btn" onClick={() => setOpen((value) => !value)} aria-label="Abrir menu">
        {open ? <X /> : <Menu />}
      </button>
      <div className={`ap-mobile-menu ${open ? "is-open" : ""}`}>
        {navItems.map((item) =>
          item.to ? (
            <Link key={item.label} to={item.to} onClick={() => setOpen(false)} className={location.pathname === item.to ? "is-active" : ""}>
              {item.label}
            </Link>
          ) : (
            <a key={item.label} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ),
        )}
        <a href="/#contato" onClick={() => setOpen(false)} className="ap-btn ap-btn-yellow">
          Seja um parceiro →
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer id="contato" className="ap-footer">
      <div className="ap-footer-grid">
        <div>
          <Link to="/" className="ap-logo ap-logo-footer">
            <img src={brandLogoSrc} alt="Logo Açaí Petróleo" />
          </Link>
          <p>Distribuidora 100% paraense.</p>
          <div className="ap-socials">
            <a aria-label="LinkedIn" href="https://www.linkedin.com"><Linkedin /></a>
            <a aria-label="Instagram" href="https://www.instagram.com/acai_petroleo/" target="_blank" rel="noreferrer"><Instagram /></a>
            <a aria-label="WhatsApp Pará" href="https://wa.me/5593991865914" target="_blank" rel="noreferrer"><MessageCircle /></a>
          </div>
        </div>
        <FooterColumn title="PÁGINAS" items={["Home", "Quem Somos", "Estrutura", "Certificações", "Base & Terminal", "Contato"]} />
        <div className="ap-footer-column">
          <strong>CONTATO</strong>
          <span>contato@acaipetroleo.com.br</span>
          <a href="https://wa.me/5566997116469" target="_blank" rel="noreferrer">Mato Grosso: (66) 99711-6469</a>
          <a href="https://wa.me/5593991865914" target="_blank" rel="noreferrer">Pará: (93) 99186-5914</a>
          <a href="https://www.instagram.com/acai_petroleo/" target="_blank" rel="noreferrer">@acai_petroleo</a>
          <span>Pará, Brasil</span>
        </div>
        <div className="ap-footer-column">
          <strong>FALE CONOSCO</strong>
          <p>Deixe seu contato e nossa equipe retorna em até 1 dia útil.</p>
          <input aria-label="Seu contato" placeholder="Seu telefone ou e-mail" />
          <button className="ap-btn ap-btn-yellow">Enviar mensagem</button>
        </div>
      </div>
      <div className="ap-footer-bottom">
        <span>© 2025 Açaí Petróleo Distribuidora. Todos os direitos reservados.</span>
        <span>Desenvolvido com orgulho no Pará.</span>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="ap-footer-column">
      <strong>{title}</strong>
      {items.map((item) => (
        <a key={item} href={item === "Certificações" ? "/certificacoes" : item.includes("Base") || item === "Estrutura" ? "/base-terminal" : "/"}>
          {item}
        </a>
      ))}
    </div>
  );
}

function PlaceholderBlock({ label, className = "", imageSrc }: { label: string; className?: string; imageSrc?: string }) {
  return (
    <div className={`ap-photo-block ${className}`}>
      {imageSrc ? <img src={imageSrc} alt={label} /> : <span>{label}</span>}
    </div>
  );
}

function SectionLabel({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <span className={dark ? "ap-label ap-label-dark" : "ap-label"}>{children}</span>;
}

function StatsBar({ stats }: { stats: { value: string; label: string; count?: number; suffix?: string; prefix?: string }[] }) {
  useCountUp();
  return (
    <section className="ap-stats-bar">
      {stats.map((stat) => (
        <div className="ap-stat-cell" key={stat.label}>
          <strong data-count={stat.count} data-suffix={stat.suffix} data-prefix={stat.prefix}>{stat.count ? "0" : stat.value}</strong>
          <span>{stat.label}</span>
        </div>
      ))}
    </section>
  );
}

export function HomePage() {
  useScrollReveal();
  useStickyCards();
  return (
    <main>
      <section className="ap-hero ap-home-hero">
        {floatingIcons.map((Icon, index) => <Icon key={index} className={`ap-floating-icon ap-fi-${index + 1}`} />)}
        <div className="ap-hero-copy" data-reveal="left">
          <span className="ap-hero-label"><i /> DISTRIBUIDORA 100% PARAENSE</span>
          <h1>Combustível que move o <em>Pará</em>.</h1>
          <p>Três décadas abastecendo o Norte com logística própria, frota dedicada e o tato de quem conhece cada estrada desta terra.</p>
          <div className="ap-actions">
            <a className="ap-btn ap-btn-yellow" href="/base-terminal">Conheça nossa estrutura</a>
            <a className="ap-btn ap-btn-outline" href="/#contato">Fale conosco</a>
          </div>
          <div className="ap-microstats">
            <span><strong>30 anos</strong><small>história</small></span>
            <span><strong>100% paraense</strong><small>origem</small></span>
            <span><strong>Frota própria</strong><small>operação</small></span>
          </div>
        </div>
        <div className="ap-hero-visual" data-reveal="right">
          <img className="ap-hero-visual-img" src={heroBaseImageSrc} alt="Base operacional da Açaí Petróleo" />
          <div className="ap-hero-visual-badge">
            <small>CAPACIDADE &amp; CONTROLE</small>
            <strong>30 anos de operação</strong>
          </div>
          <div className="ap-hero-visual-caption">
            <span>REFERÊNCIA</span>
            <p>Infraestrutura própria para abastecer com segurança e previsibilidade.</p>
          </div>
        </div>
      </section>

      <StatsBar stats={[{ value: "30", label: "anos de história", count: 30 }, { value: "100%", label: "paraense", count: 100, suffix: "%" }, { value: "3", label: "frentes de operação", count: 3 }, { value: "24h", label: "operação contínua", count: 24, suffix: "h" }]} />

      <section className="ap-spotlight-grid">
        <article data-reveal="left">
          <SectionLabel dark>COMPROMISSO</SectionLabel>
          <h2>Movimento constante para a energia certa chegar.</h2>
          <p>Nosso modelo integra logística, segurança operacional e atendimento consultivo para transformar abastecimento em vantagem competitiva para cada parceiro.</p>
        </article>
        <article className="ap-spotlight-card" data-reveal="right">
          <strong>Índice de continuidade</strong>
          <h3 data-count={98} data-suffix="%">0%</h3>
          <p>operações atendidas sem interrupção em janelas críticas.</p>
        </article>
      </section>

      <section id="quem-somos" className="ap-sticky-section ap-warm" data-sticky-group>
        <div className="ap-sticky-left">
          <SectionLabel>QUEM SOMOS</SectionLabel>
          <h2>Uma empresa da nossa terra.</h2>
          <p>Família, tradição e 30 anos de estrada.</p>
          <i className="ap-vertical-line" />
        </div>
        <div className="ap-sticky-cards">
          {[
            ["01", "Família desde o início", "A Açaí Petróleo nasceu de uma visão familiar. Desde o avô da Maria Clara, a empresa carrega em seu DNA o cuidado com as pessoas e o compromisso genuíno com a região Norte."],
            ["02", "30 anos de estrada", "Três décadas percorrendo o Pará, entendendo a logística do Norte como ninguém. Cada rota, cada entrega, cada parceiro — construídos com conhecimento local e relação de confiança."],
            ["03", "Cultura viva por gerações", "A cultura da Açaí Petróleo não está em manuais. Ela vive nas pessoas, nos motoristas, nos parceiros — passada de geração em geração com orgulho e responsabilidade."],
            ["04", "Tradição com frutos", "Como o açaí que dá nome à empresa: raízes profundas, frutos reais. Solidez que sustenta quem depende de nós e cresce junto com o Pará."],
          ].map(([num, title, text]) => <StoryCard key={num} num={num} title={title} text={text} />)}
        </div>
      </section>

      <section className="ap-dark ap-section">
        <div className="ap-centered" data-reveal="up">
          <h2 className="ap-serif-title">Três frentes, uma só força.</h2>
          <p>Da base ao posto, do posto à estrada.</p>
        </div>
        <div className="ap-fronts-grid" data-reveal="cards">
          <FrontCard Icon={Factory} tag="DISTRIBUIDORA" title="Distribuição para todo o Pará" text="Combustíveis para postos, frotas e indústrias. Logística própria, entrega garantida em cada canto do estado." />
          <FrontCard Icon={Truck} tag="TRANSPORTE" title="Frota própria, rota certa" text="Caminhões-tanque próprios, rastreados e operados por equipe treinada para cada rota da região Norte." highlight />
          <FrontCard Icon={Fuel} tag="POSTOS" title="A cara do Pará em cada posto" text="Rede de postos com atendimento humano, infraestrutura moderna e o combustível certo para cada necessidade." />
        </div>
      </section>

      <section className="ap-truck-section">
        <div data-reveal="left">
          <SectionLabel dark>FROTA AÇAÍ PETRÓLEO</SectionLabel>
          <h2>O caminhão que representa nossa operação no Norte.</h2>
          <p>Frota própria, manutenção preventiva e equipe treinada para manter segurança, disponibilidade e ritmo de entrega em todo o Pará.</p>
          <div className="ap-truck-cards">
            <article>
              <strong>100% própria</strong>
              <p>Controle total de qualidade e prazos na operação.</p>
            </article>
            <article>
              <strong>Rastreamento ativo</strong>
              <p>Monitoramento de rota em tempo real para previsibilidade.</p>
            </article>
            <article>
              <strong>Padrão operacional</strong>
              <p>Protocolos de segurança e conformidade em toda jornada.</p>
            </article>
          </div>
        </div>
        <img data-reveal="right" src={truckImageSrc} alt="Caminhão Açaí Petróleo" />
      </section>

      <section className="ap-company-sections ap-dark">
        <div className="ap-centered">
          <SectionLabel>ÁREAS ESTRATÉGICAS</SectionLabel>
          <h2 className="ap-serif-title">Quatro pilares da evolução da empresa.</h2>
        </div>
        <div className="ap-company-grid" data-reveal="cards">
          <CompanySectionCard Icon={Landmark} title="Governança" text="Ritmo de expansão orientado por processos, indicadores e decisões com responsabilidade regional." />
          <CompanySectionCard Icon={Users} title="Pessoas" text="Formação contínua para equipes operacionais, técnicas e comerciais com foco em cultura de segurança." />
          <CompanySectionCard Icon={Globe} title="Inovação logística" text="Rotas e monitoramento operacional com visão preditiva para reduzir riscos e antecipar demandas." />
          <CompanySectionCard Icon={Award} title="Qualidade percebida" text="Padrões internos de entrega, documentação e atendimento para elevar a experiência dos parceiros." />
        </div>
      </section>

      <section className="ap-process-flow ap-warm">
        <div data-reveal="left">
          <SectionLabel dark>FLUXO DE OPERAÇÃO</SectionLabel>
          <h2>Como entregamos valor, da demanda ao abastecimento.</h2>
          <p className="ap-process-intro">Cada etapa combina inteligência logística, segurança operacional e acompanhamento próximo para garantir previsibilidade em toda a jornada.</p>
        </div>
        <div className="ap-process-steps" data-reveal="right">
          {[
            ["01", "Diagnóstico da operação", "Leitura técnica do cenário, consumo e criticidade da sua operação.", "Mapeamento inicial"],
            ["02", "Planejamento logístico", "Definição de volumes, janelas e rotas para maior eficiência.", "Plano de abastecimento"],
            ["03", "Execução monitorada", "Entrega com rastreabilidade em tempo real e protocolos de segurança.", "Operação em curso"],
            ["04", "Pós-atendimento", "Avaliação de performance e ajustes contínuos para evolução da operação.", "Melhoria contínua"],
          ].map(([step, title, text, tag]) => (
            <article key={step}>
              <header>
                <span>{step}</span>
                <small>{tag}</small>
              </header>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="ap-news-room ap-dark">
        <div className="ap-centered">
          <SectionLabel>NOTÍCIAS & IMPACTO</SectionLabel>
          <h2 className="ap-serif-title">Resultados que movimentam o setor.</h2>
        </div>
        <div className="ap-news-grid" data-reveal="cards">
          <article><small>EFICIÊNCIA</small><h3>Redução de tempo em ciclos logísticos estratégicos.</h3></article>
          <article><small>SUSTENTABILIDADE</small><h3>Programa de prevenção e resposta ambiental em expansão.</h3></article>
          <article><small>PARCERIAS</small><h3>Novas alianças regionais fortalecendo a cobertura no Norte.</h3></article>
        </div>
      </section>

      <section className="ap-highlight-banner">
        <p>Empresa paraense, gestão próxima e operação de alta confiança para quem não pode parar.</p>
      </section>

      <Testimonials />
      <MainCta heading="Seu negócio merece um parceiro de verdade." word="verdade" button="Entrar em contato →" />
    </main>
  );
}

function StoryCard({ num, title, text }: { num: string; title: string; text: string }) {
  return <article className="ap-story-card" data-sticky-card><span>{num}</span><h3>{title}</h3><p>{text}</p></article>;
}

function FrontCard({ Icon, tag, title, text, highlight = false }: { Icon: typeof Fuel; tag: string; title: string; text: string; highlight?: boolean }) {
  return <article className={`ap-front-card ${highlight ? "is-highlight" : ""}`}><Icon /><span>{tag}</span><h3>{title}</h3><p>{text}</p><i /></article>;
}

function Testimonials() {
  const items = [
    ["Parceiro há mais de 10 anos. A Açaí Petróleo nunca nos deixou na mão — conhecem cada detalhe da nossa rota como se fosse deles.", "Carlos M.", "Gestor de Frota", "C"],
    ["Empresa de verdade, com gente de verdade. Quando ligo, falo com uma pessoa, não com um sistema. Isso vale muito aqui no interior.", "Raimunda S.", "Proprietária de Posto", "R"],
    ["Entrega pontual, combustível de qualidade e sempre disponíveis. Em 8 anos nunca tive problema que não fosse resolvido no mesmo dia.", "João P.", "Transportador Autônomo", "J"],
  ];
  return <section className="ap-testimonials"><div className="ap-centered"><span className="ap-pill-label">PARCEIROS</span><h2>Quem está na estrada com a gente.</h2></div><div className="ap-testimonial-grid">{items.map(([quote, name, role, initial], index) => <article key={name} data-reveal="up" style={{ transitionDelay: `${index * 0.15}s` }}><b>“</b><p>{quote}</p><footer><i>{initial}</i><span><strong>{name}</strong><small>{role}</small></span></footer></article>)}</div></section>;
}

function MainCta({ heading, word, button }: { heading: string; word?: string; button: string }) {
  const before = word ? heading.replace(word, "") : heading;
  return <section className="ap-main-cta" data-reveal="scale"><span className="ap-bg-letters">AP</span><div><h2>{before}{word && <em>{word}</em>}</h2><p>Fale com nossa equipe e descubra como a Açaí Petróleo pode abastecer sua operação com segurança e eficiência.</p><a href="/#contato" className="ap-btn ap-btn-yellow">{button}</a><small>Atendimento humano. Sem robô, sem espera.</small></div></section>;
}

export function CertificacoesPage() {
  useScrollReveal();
  return (
    <main>
      <section className="ap-subhero ap-bordeaux">
        <SectionLabel>CONFORMIDADE &amp; SEGURANÇA</SectionLabel>
        <h1>Operamos com certificação e responsabilidade.</h1>
        <p>Cada licença é a prova de que levamos a sério quem depende de nós.</p>
        <i />
      </section>
      <section className="ap-two-col ap-white">
        <div data-reveal="left">
          <h2>Conformidade não é burocracia. É respeito.</h2>
          <p>No setor de combustíveis, operar dentro das normas é a base de tudo. Cada certificação representa um compromisso real com a segurança dos nossos parceiros, colaboradores e do meio ambiente paraense.</p>
        </div>
        <div className="ap-icon-grid" data-reveal="right">
          {([[ShieldCheck, "Segurança Operacional"], [FileCheck, "Conformidade Regulatória"], [Leaf, "Responsabilidade Ambiental"], [HardHat, "Proteção aos Trabalhadores"]] as const).map(([Icon, title]) => (
            <article key={title}>
              <Icon />
              <strong>{title}</strong>
            </article>
          ))}
        </div>
      </section>
      <section className="ap-cert-section">
        <div className="ap-centered"><h2>Nossas certificações.</h2></div>
        <div className="ap-cert-cards container-cert-pai" data-reveal="cards">
          <CertCard title="Registro ANP" badge="Agência Nacional do Petróleo" text="Autorização regulatória para operação segura e transparente no mercado de combustíveis." />
          <CertCard title="Licença Ambiental" badge="Responsabilidade territorial" text="Compromisso com controle, prevenção e proteção do território paraense." highlight />
          <CertCard title="INMETRO" badge="Metrologia e qualidade" text="Procedimentos medidos, calibrados e conferidos para cada etapa da operação." />
        </div>
      </section>
      <Timeline />
      <section className="ap-page-extra-grid ap-dark">
        <ExtraSection title="Auditorias internas" text="Ritos trimestrais para validar protocolos críticos e aprimorar respostas operacionais." />
        <ExtraSection title="Treinamento regulatório" text="Atualização constante das equipes em normas técnicas e legais do setor." />
        <ExtraSection title="Gestão documental digital" text="Controle de evidências e histórico de inspeções com acesso para parceiros." />
      </section>
      <section className="ap-transparency">
        <h2>Documentação disponível para parceiros.</h2>
        <p>Todos os nossos registros estão disponíveis para consulta por nossos parceiros. Confiança se constrói com documentos, não só com palavras.</p>
        <a href="/#contato" className="ap-btn ap-btn-bordeaux">Solicitar documentação</a>
      </section>
      <MainCta heading="Quer saber mais sobre nossa conformidade?" button="Fale com nossa equipe" />
    </main>
  );
}

function CertCard({ title, badge, text, highlight = false }: { title: string; badge: string; text: string; highlight?: boolean }) { return <article className={highlight ? "ap-cert-card is-highlight" : "ap-cert-card"}><span>{badge}</span><h3>{title}</h3><p>{text}</p></article>; }

function Timeline() { const years = [["1994","Início da jornada familiar."],["2000","Expansão das primeiras rotas."],["2010","Operação estruturada e frota dedicada."],["2018","Novos processos de controle."],["2024","Conformidade como cultura contínua."]]; return <section className="ap-timeline ap-dark"><div className="ap-centered"><h2 className="ap-serif-title">30 anos operando dentro da lei.</h2></div><div className="ap-timeline-row">{years.map(([year, text], i) => <article key={year} data-reveal="left" style={{ transitionDelay: `${i * 0.15}s` }}><strong>{year}</strong><p>{text}</p></article>)}</div></section>; }

export function BaseTerminalPage() {
  useScrollReveal();
  useStickyCards();
  return (
    <main>
      <section className="ap-hero ap-base-hero">
        <div className="ap-hero-copy" data-reveal="left">
          <SectionLabel>INFRAESTRUTURA</SectionLabel>
          <h1>Nossa base. Nossa força.</h1>
          <p>Infraestrutura própria, localizada estrategicamente no Pará, para garantir abastecimento contínuo, seguro e eficiente.</p>
          <a className="ap-btn ap-btn-yellow" href="#estrutura">Ver nossa estrutura ↓</a>
        </div>
      </section>
      <section id="estrutura" className="ap-two-col ap-white">
        <PlaceholderBlock label="Base operacional Açaí Petróleo" className="ap-base-structure-photo" imageSrc={heroBaseImageSrc} />
        <div data-reveal="right">
          <SectionLabel>ESTRUTURA PRÓPRIA</SectionLabel>
          <h2>Uma base construída para o Norte.</h2>
          <p>Uma operação pensada para as distâncias, climas e desafios da região. Da armazenagem ao carregamento, cada detalhe existe para entregar segurança e previsibilidade.</p>
          <div className="ap-inline-pills">
            <span><MapPin aria-hidden /> Localização estratégica</span>
            <span><ShieldCheck aria-hidden /> Segurança certificada</span>
            <span><Zap aria-hidden /> Operação 24h</span>
          </div>
        </div>
      </section>
      <section className="ap-sticky-section ap-warm" data-sticky-group>
        <div className="ap-sticky-left"><SectionLabel>CAPACIDADE</SectionLabel><h2>Estrutura que sustenta o Pará.</h2><i className="ap-vertical-line" /></div>
        <div className="ap-sticky-cards">
          {([[Factory, "Tanques de Armazenamento", "Armazenagem planejada para abastecimento contínuo e seguro.", "ANP"], [ShieldCheck, "Sistema de Segurança", "Protocolos, equipamentos e pessoas preparados para prevenir riscos.", "Segurança"], [Truck, "Logística de Carregamento", "Fluxo eficiente para reduzir espera e manter cada rota no horário.", "Operação"], [Gauge, "Controle Operacional", "Acompanhamento constante de qualidade, volume e rastreabilidade.", "Rastreio"]] as const).map(([Icon, title, text, tag]) => (
            <article className="ap-story-card ap-icon-story" data-sticky-card key={title}><Icon /><h3>{title}</h3><p>{text}</p><small>{tag}</small></article>
          ))}
        </div>
      </section>
      <StatsBar stats={[{ value: "30+", label: "anos", count: 30, suffix: "+" }, { value: "24h", label: "funcionamento", count: 24, suffix: "h" }, { value: "100%", label: "rastreabilidade", count: 100, suffix: "%" }, { value: "3", label: "produtos", count: 3 }]} />
      <section className="ap-location ap-dark">
        <div className="ap-centered"><h2 className="ap-serif-title">Estrategicamente localizada no Pará.</h2><p>Próxima de rotas essenciais para manter o Norte abastecido.</p></div>
        <div className="ap-map">
          <iframe
            title="Mapa Açaí Petróleo"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.892160259483!2d-54.9383021!3d-9.942929999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x93072d279c1f5be9%3A0xe49c334c551eedbe!2zQcOnYWkgUGV0csOzbGVv!5e0!3m2!1sen!2sbr!4v1777413364250!5m2!1sen!2sbr"
            width="600"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="ap-info-pills"><span>Rotas estaduais</span><span>Base operacional</span><span>Atendimento regional</span></div>
      </section>
      <section className="ap-page-extra-grid ap-warm">
        <ExtraSection title="Capacidade escalável" text="Estrutura preparada para crescimento de demanda com janelas operacionais flexíveis." />
        <ExtraSection title="Torre de monitoramento" text="Acompanhamento contínuo de carga, rota e desempenho para tomada de decisão rápida." />
        <ExtraSection title="Protocolos de contingência" text="Planos técnicos para cenários críticos garantindo resiliência em toda a operação." />
      </section>
      <section className="ap-two-col ap-warm">
        <div data-reveal="left"><h2>Operamos com responsabilidade com o território que nos criou.</h2><p>Cuidar do Pará é cuidar da origem da Açaí Petróleo. Por isso, seguimos processos, controles e práticas que reduzem riscos e preservam relações de confiança.</p></div>
        <div className="ap-small-cards" data-reveal="right"><article>Controle preventivo em áreas críticas da operação.</article><article>Equipe treinada para rotinas ambientais e segurança.</article><article>Documentação disponível para parceiros e auditorias.</article></div>
      </section>
      <MainCta heading="Quer conhecer nossa base?" button="Agendar visita técnica" />
    </main>
  );
}

function CompanySectionCard({ Icon, title, text }: { Icon: typeof Users; title: string; text: string }) {
  return (
    <article className="ap-company-card">
      <Icon />
      <h3>{title}</h3>
      <p>{text}</p>
      <a href="/#contato">Saiba mais <ArrowRight /></a>
    </article>
  );
}

function ExtraSection({ title, text }: { title: string; text: string }) {
  return (
    <article className="ap-extra-card" data-reveal="up">
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
