import { useEffect, useState } from "react";
import { Activity, ArrowDown, ArrowUpRight, ChartNoAxesCombined, Database, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { SiAmazonwebservices, SiDotnet, SiReact, SiPython, SiPostgresql, SiSqlite, SiDocker, SiGrafana, SiGit, SiKubernetes, SiRedis } from "react-icons/si";
import { FaFileExcel } from "react-icons/fa6";
import { TbBrandAzure } from "react-icons/tb";
import "./styles.css";

const EMAIL = "monteiro.miguel9752@gmail.com";
const GITHUB = "https://github.com/MiguelMonteiroo";
const LINKEDIN = "https://www.linkedin.com/in/miguel-monteiro-3a3675231/";
const REMEDIN = "https://remedin-landing.vercel.app";
const DATASUS_BI = "https://github.com/MiguelMonteiroo/datasus-internacoes-rj-powerbi";
const BI_IMAGES = ["/images/datasus-comparacao.png", "/images/datasus-perfil-etario.png"];

const copy = {
  en: {
    nav: ["Work", "Data", "Career", "Tools", "About", "Contact"],
    heroLabel: "Miguel Monteiro / Data & Software Engineering",
    heroTitle: "Making sense of data, building useful software, and staying curious.",
    heroText: "I work across software engineering, data, and observability. I enjoy turning complex problems into practical things that make someone's day easier.",
    explore: "Explore my work",
    contactShortcut: "Contact",
    projectLabel: "Featured project",
    projectTitle: "Remedin",
    projectText: "An Android app in development for medication schedules, dose reminders, and a private local history. Built to keep essential information on the device and make daily routines easier to manage.",
    projectMeta: ["Android app", "In progress", "Local-first"],
    visit: "Visit project",
    biLabel: "Data project / Power BI",
    biTitle: "Respiratory admissions in Rio.",
    biText: "A Power BI report on respiratory hospital admissions in Rio de Janeiro's public health system from 2020 to 2025, with a separate comparison to COVID-19 treatment procedure records. I transformed the datasets in Power Query and used DAX to explore monthly trends and age groups.",
    biStatValue: "371,313",
    biStatLabel: "Respiratory admissions, 2020–2025",
    biMeta: ["Power BI", "Power Query", "DAX", "SIH/SUS"],
    biVisit: "View on GitHub",
    biViewsLabel: "Report views",
    biViews: ["Monthly trends", "Age profile"],
    biImageAlt: ["Power BI chart comparing monthly respiratory admissions and COVID-19 treatment procedure records in Rio de Janeiro", "Power BI bar chart of respiratory admissions in Rio de Janeiro by age group"],
    biCaptions: ["SIH/SUS · Mar 2020–May 2022 · Series may overlap", "SIH/SUS · 2020–2025 · Admissions, not unique people"],
    biOpenImage: "Open report image at full size",
    dataLabel: "Data practice",
    dataTitle: "Making data useful.",
    dataText: "My work with data has grown through production systems: ETL processes, SQL analysis, databases, and observability for high-volume applications.",
    dataItems: [
      ["Data pipelines", "Improving ETL processes and the movement of information across services."],
      ["Analysis & storage", "Writing SQL queries and working with relational and local databases."],
      ["Observability", "Building dashboards, alerts, and monitoring workflows for critical systems."],
    ],
    dataNote: "I'm deepening these skills through independent study and hands-on projects.",
    journeyLabel: "Experience",
    journeyTitle: "A path shaped by practice.",
    journey: [
      ["Jan 2025 — Sep 2026", "Software Engineer", "Transfero", "Built services, APIs, integrations, and data flows for back-office and financial platforms."],
      ["Mar 2025 — present", "Software Engineering", "FIAP", "Studying architecture, distributed systems, and the foundations of software engineering."],
      ["2024", "Observability & Monitoring Intern", "Transfero", "Created dashboards, alerts, and monitoring automations for payment systems processing up to 1 million transactions per day."],
      ["2023 — 2024", "Transfero Academy", "Transfero", "A training program that introduced me to corporate software development, product, and business context."],
      ["2022 — 2023", "Development Intern", "OBInvest", "Built communication automations and updated the website of OBInvest while studying Industrial Automation at CEFET-RJ. The Brazilian investment olympiad has reached more than 25,000 participants and over 1,000 schools."],
    ],
    stackTitle: "Tools I work with.",
    stack: ["Core", "Data", "Infrastructure", "Observability"],
    aboutLabel: "About",
    aboutTitle: "Serious about the work. Curious about the process.",
    aboutText: "I care about clear thinking, reliable delivery, and collaboration. The most rewarding projects are the ones that help people, and I believe enjoying the craft makes the work better.",
    contactLabel: "Contact",
    contactTitle: "Let's build something useful.",
    contactText: "A project, a technical problem, or a good conversation. I'd be glad to hear from you.",
    email: "Email me",
    github: "GitHub",
    linkedin: "LinkedIn",
    home: "Back to top",
    screenshot: "Remedin app screen with demonstration data",
  },
  pt: {
    nav: ["Projetos", "Dados", "Trajetória", "Ferramentas", "Sobre", "Contato"],
    heroLabel: "Miguel Monteiro / Data & Software Engineering",
    heroTitle: "Busco respostas nos dados, construo software útil e sigo curioso.",
    heroText: "Atuo entre engenharia de software, dados e observabilidade. Gosto de transformar problemas complexos em soluções práticas que facilitem a vida de alguém.",
    explore: "Conheça meu trabalho",
    contactShortcut: "Contato",
    projectLabel: "Projeto em destaque",
    projectTitle: "Remedin",
    projectText: "Aplicativo Android em desenvolvimento para organizar medicamentos, lembrar doses e manter um histórico local e privado. Feito para guardar as informações essenciais no aparelho e simplificar a rotina.",
    projectMeta: ["App Android", "Em desenvolvimento", "Local-first"],
    visit: "Visitar projeto",
    biLabel: "Projeto de dados / Power BI",
    biTitle: "Internações respiratórias no Rio.",
    biText: "Relatório em Power BI sobre internações por doenças respiratórias no SUS do Rio de Janeiro entre 2020 e 2025, com uma comparação separada aos registros do procedimento de tratamento da COVID-19. Transformei as bases no Power Query e usei DAX para analisar tendências mensais e faixas etárias.",
    biStatValue: "371.313",
    biStatLabel: "Internações respiratórias, 2020–2025",
    biMeta: ["Power BI", "Power Query", "DAX", "SIH/SUS"],
    biVisit: "Ver no GitHub",
    biViewsLabel: "Vistas do relatório",
    biViews: ["Evolução mensal", "Perfil etário"],
    biImageAlt: ["Gráfico em Power BI que compara internações respiratórias e registros do procedimento de tratamento da COVID-19 no Rio de Janeiro", "Gráfico de barras em Power BI com internações respiratórias no Rio de Janeiro por faixa etária"],
    biCaptions: ["SIH/SUS · Mar 2020–mai 2022 · As séries podem se sobrepor", "SIH/SUS · 2020–2025 · Internações, não pessoas únicas"],
    biOpenImage: "Abrir imagem do relatório em tamanho completo",
    dataLabel: "Prática com dados",
    dataTitle: "Dados que ajudam a decidir.",
    dataText: "Minha experiência com dados vem de sistemas em produção: processos ETL, análise com SQL, bancos de dados e observabilidade em aplicações de alto volume.",
    dataItems: [
      ["Fluxos de dados", "Evolução de processos ETL e do fluxo de informações entre serviços."],
      ["Análise e armazenamento", "Consultas SQL e trabalho com bancos relacionais e locais."],
      ["Observabilidade", "Construção de dashboards, alertas e rotinas de monitoramento para sistemas críticos."],
    ],
    dataNote: "Aprofundo essas habilidades em estudos independentes e projetos práticos.",
    journeyLabel: "Experiência",
    journeyTitle: "Uma trajetória feita na prática.",
    journey: [
      ["jan 2025 — set 2026", "Software Engineer", "Transfero", "Desenvolvimento de serviços, APIs, integrações e fluxos de dados para plataformas de back-office e sistemas financeiros."],
      ["mar 2025 — atual", "Engenharia de Software", "FIAP", "Estudos em arquitetura, sistemas distribuídos e fundamentos de engenharia de software."],
      ["2024", "Estagiário de Observabilidade e Monitoramento", "Transfero", "Criação de dashboards, alertas e automações de monitoramento para sistemas de pagamento que processavam até 1 milhão de transações por dia."],
      ["2023 — 2024", "Transfero Academy", "Transfero", "Programa de formação que marcou minha entrada no mercado de software corporativo, conectando tecnologia, produto e negócios."],
      ["2022 — 2023", "Estagiário de Desenvolvimento", "OBInvest", "Automações de comunicação e melhorias no site da OBInvest durante o curso técnico em Automação Industrial no CEFET-RJ. A olimpíada brasileira de investimentos alcançou mais de 25 mil participantes e mais de mil escolas."],
    ],
    stackTitle: "Ferramentas que uso.",
    stack: ["Core", "Dados", "Infraestrutura", "Observabilidade"],
    aboutLabel: "Sobre",
    aboutTitle: "Levo o trabalho a sério. E gosto do processo.",
    aboutText: "Valorizo clareza, entregas confiáveis e colaboração. Os projetos mais gratificantes são os que ajudam pessoas, e acredito que gostar do que faço melhora o resultado.",
    contactLabel: "Contato",
    contactTitle: "Vamos construir algo útil.",
    contactText: "Um projeto, um desafio técnico ou uma boa conversa. Vou gostar de ouvir.",
    email: "Enviar e-mail",
    github: "GitHub",
    linkedin: "LinkedIn",
    home: "Voltar ao início",
    screenshot: "Tela do aplicativo Remedin com dados de demonstração",
  },
};

const tools = [
  [SiDotnet, SiReact],
  [SiPython, SiPostgresql, SiRedis, Database, SiSqlite, ChartNoAxesCombined, FaFileExcel],
  [SiDocker, SiGit, SiAmazonwebservices, TbBrandAzure, SiKubernetes],
  [SiGrafana, Activity],
];
const toolNames = [
  [".NET", "React"],
  ["Python", "PostgreSQL", "Redis", "Cosmos DB", "SQLite", "Power BI", "Excel"],
  ["Docker", "Git / GitHub", "AWS", "Azure", "Kubernetes"],
  ["Grafana", "Azure Log Analytics"],
];

function useReveal(language) {
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [language]);
}

function SectionLabel({ children }) {
  return <p className="section-label">{children}</p>;
}

export function App() {
  const [language, setLanguage] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [biView, setBiView] = useState(0);
  const t = copy[language];
  useReveal(language);
  useEffect(() => { document.documentElement.lang = language === "pt" ? "pt-BR" : "en"; }, [language]);
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const updateHeader = () => {
      const currentY = window.scrollY;
      const movement = currentY - lastY;

      if (currentY < 96 || menuOpen) {
        setHeaderHidden(false);
        lastY = currentY;
      } else if (Math.abs(movement) > 5) {
        setHeaderHidden(movement > 0);
        lastY = currentY;
      }
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateHeader);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateHeader();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [menuOpen]);
  const ids = ["work", "data", "journey", "stack", "about", "contact"];

  return <div className="site" id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className={headerHidden ? "masthead is-hidden" : "masthead"}>
      <nav className={menuOpen ? "nav open" : "nav"} aria-label="Main navigation">
        {t.nav.map((label, index) => <a key={ids[index]} href={`#${ids[index]}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <div className="language" aria-label="Language"><button className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}>EN</button><span>/</span><button className={language === "pt" ? "active" : ""} onClick={() => setLanguage("pt")}>PT</button></div>
        <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
    </header>

    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <img className="hero-art" src="/images/data-collage.png" alt="" />
        <div className="hero-content reveal">
          <SectionLabel>{t.heroLabel}</SectionLabel>
          <h1 id="hero-title">{t.heroTitle}</h1>
          <p>{t.heroText}</p>
          <div className="hero-actions"><a className="hero-action" href="#work">{t.explore}<ArrowDown size={19} /></a><a className="hero-action" href="#contact">{t.contactShortcut}<ArrowDown size={19} /></a></div>
        </div>
      </section>

      <section className="project-section page-section" id="work" aria-labelledby="work-title">
        <div className="project-heading reveal"><SectionLabel>{t.projectLabel}</SectionLabel><h2 id="work-title">{t.projectTitle}</h2><p>{t.projectText}</p><div className="project-tags">{t.projectMeta.map(tag => <span key={tag}>{tag}</span>)}</div><a className="text-action" href={REMEDIN} target="_blank" rel="noreferrer">{t.visit}<ArrowUpRight size={19} /></a></div>
        <div className="project-art reveal"><div className="project-art-paper" /><span className="project-art-stamp">IN<br />PROGRESS</span><div className="phone-frame"><img src="/images/remedin-home.png" alt={t.screenshot} /></div></div>
      </section>

      <section className="bi-section page-section" id="bi-project" aria-labelledby="bi-title">
        <div className="bi-heading reveal">
          <SectionLabel>{t.biLabel}</SectionLabel>
          <h2 id="bi-title">{t.biTitle}</h2>
          <p>{t.biText}</p>
          <div className="bi-stat"><strong>{t.biStatValue}</strong><span>{t.biStatLabel}</span></div>
          <div className="project-tags">{t.biMeta.map(tag => <span key={tag}>{tag}</span>)}</div>
          <a className="text-action" href={DATASUS_BI} target="_blank" rel="noreferrer">{t.biVisit}<ArrowUpRight size={19} /></a>
        </div>
        <div className="bi-report reveal">
          <div className="bi-report-bar">
            <div className="bi-tabs" role="tablist" aria-label={t.biViewsLabel}>
              {t.biViews.map((label, index) => <button
                key={index}
                id={`bi-tab-${index}`}
                type="button"
                role="tab"
                aria-controls="bi-panel"
                aria-selected={biView === index}
                tabIndex={biView === index ? 0 : -1}
                onClick={() => setBiView(index)}
                onKeyDown={event => {
                  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                  event.preventDefault();
                  const next = event.key === "ArrowRight" ? (index + 1) % BI_IMAGES.length : (index + BI_IMAGES.length - 1) % BI_IMAGES.length;
                  setBiView(next);
                  document.getElementById(`bi-tab-${next}`).focus();
                }}
              >{label}</button>)}
            </div>
            <a className="bi-open-image" href={BI_IMAGES[biView]} target="_blank" rel="noreferrer" aria-label={t.biOpenImage} title={t.biOpenImage}><ArrowUpRight size={19} /></a>
          </div>
          <div className="bi-panel" id="bi-panel" role="tabpanel" aria-labelledby={`bi-tab-${biView}`} tabIndex={0}>
            <a href={BI_IMAGES[biView]} target="_blank" rel="noreferrer" aria-label={t.biOpenImage}>
              <img src={BI_IMAGES[biView]} alt={t.biImageAlt[biView]} />
            </a>
          </div>
          <p className="bi-caption">{t.biCaptions[biView]}</p>
        </div>
      </section>

      <section className="data-section page-section" id="data" aria-labelledby="data-title">
        <div className="data-top">
          <div className="data-lead reveal"><SectionLabel>{t.dataLabel}</SectionLabel><h2 id="data-title">{t.dataTitle}</h2><p>{t.dataText}</p><p className="data-note">{t.dataNote}</p></div>
          <img className="data-art" src="/images/data-texture.png" alt="" loading="lazy" />
        </div>
        <div className="data-entries">{t.dataItems.map(([title, description]) => <article className="data-entry" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="journey-section page-section" id="journey" aria-labelledby="journey-title">
        <div className="journey-heading reveal"><SectionLabel>{t.journeyLabel}</SectionLabel><h2 id="journey-title">{t.journeyTitle}</h2></div>
        <img className="journey-texture" src="/images/journey-poster.png" alt="" loading="lazy" />
        <ol className="journey-list">{t.journey.map(([period, title, org, description]) => <li className="journey-item reveal" key={period + title}><time>{period}</time><div><h3>{title}</h3><strong>{org}</strong><p>{description}</p></div></li>)}</ol>
      </section>

      <section className="stack-section page-section" id="stack" aria-labelledby="stack-title"><div className="stack-heading reveal"><h2 id="stack-title">{t.stackTitle}</h2><div className="stack-art" aria-hidden="true"><span /><span /><span /></div></div><div className="stack-groups">{t.stack.map((title, index) => <article className="stack-group reveal" key={title}><h3>{title}</h3><ul>{tools[index].map((Icon, itemIndex) => <li key={toolNames[index][itemIndex]}><Icon aria-hidden="true" /><span>{toolNames[index][itemIndex]}</span></li>)}</ul></article>)}</div></section>

      <section className="about-section page-section" id="about" aria-labelledby="about-title"><div className="about-decoration" aria-hidden="true"><span /><span /><span /></div><div className="about-copy reveal"><SectionLabel>{t.aboutLabel}</SectionLabel><h2 id="about-title">{t.aboutTitle}</h2><p>{t.aboutText}</p></div></section>
      <section className="contact-section page-section" id="contact" aria-labelledby="contact-title"><div className="contact-heading reveal"><SectionLabel>{t.contactLabel}</SectionLabel><h2 id="contact-title">{t.contactTitle}</h2><p>{t.contactText}</p></div><div className="contact-actions reveal"><a href={`mailto:${EMAIL}`}><Mail size={21} /><span>{t.email}<small>{EMAIL}</small></span><ArrowUpRight size={21} /></a><a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={21} /><span>{t.linkedin}<small>linkedin.com/in/miguel-monteiro-3a3675231</small></span><ArrowUpRight size={21} /></a><a href={GITHUB} target="_blank" rel="noreferrer"><Github size={21} /><span>{t.github}<small>github.com/MiguelMonteiroo</small></span><ArrowUpRight size={21} /></a></div></section>
    </main>
    <footer><span>© {new Date().getFullYear()} Miguel Monteiro</span><a href="#top">{t.home} ↑</a></footer>
  </div>;
}
