import { useMemo, useState } from "react";
import { ArrowUpRight, BriefcaseBusiness, Code2, Github, Mail } from "lucide-react";
import {
  SiDotnet,
  SiReact,
  SiNodedotjs,
  SiPostgresql,
  SiRedis,
  SiSqlite,
  SiDocker,
  SiKubernetes,
  SiGit,
  SiGrafana,
  SiNewrelic,
} from "react-icons/si";
import { FaMicrosoft } from "react-icons/fa";
import { TbBrandCSharp } from "react-icons/tb";

const content = {
  pt: {
    nav: ["Início", "Trajetória", "Stack", "Projetos", "Sobre", "Contato"],
    eyebrow: "olá, eu sou",
    role: "software engineer",
    headline: "Código, curiosidade e projetos que fazem diferença para alguém.",
    intro:
      "Gosto de criar software útil, bem cuidado e fácil de evoluir, juntando qualidade técnica e vontade de aprender no caminho.",
    projects: "Ver projetos",
    journeyTitle: "Trajetória",
    journeyKicker: "Journey",
    journeyText: "Uma linha do tempo da minha caminhada como engenheiro de software.",
    stackTitle: "Stack",
    stackText: "Principais ferramentas que aparecem no meu dia a dia.",
    highlightsTitle: "Projetos & destaques",
    highlightsText: "Espaço reservado para projetos que vou publicar em breve.",
    aboutTitle: "Como eu trabalho",
    aboutText:
      "Eu gosto de aprender enquanto construo, cuidar dos detalhes sem perder leveza e colaborar em projetos que deixam a vida de alguém um pouco melhor.",
    contactTitle: "Vamos construir algo útil juntos?",
    contactText:
      "Estou aberto a boas conversas sobre tecnologia, produto, arquitetura e oportunidades onde curiosidade e qualidade caminham juntas.",
    email: "Enviar e-mail",
    github: "Ver GitHub",
    footer: "Feito com calma, energético e código.",
    principles: [
      "Curiosidade prática",
      "Software que ajuda pessoas",
      "Deploy com controle",
      "Diversão no processo",
    ],
    journey: [
      {
        period: "2025 - atual",
        title: "Software Engineer",
        org: "Transfero",
        color: "blue",
        description:
          "Atuação na equipe responsável por plataformas de back-office e sistemas financeiros, desenvolvendo serviços, APIs e integrações. Também contribuo com microsserviços, processos ETL, banco de dados, arquitetura distribuída e aplicações orientadas a eventos.",
        tags: [".NET", "ASP.NET Core", "Microservices", "PostgreSQL", "Azure"],
      },
      {
        period: "2024",
        title: "Estagiário de Observabilidade e Monitoramento",
        org: "Transfero",
        color: "green",
        description:
          "Criação de dashboards, alertas e automações de monitoramento para sistemas críticos com alto volume transacional.",
        tags: ["Grafana", "New Relic", "Log Analytics", "Alerts", "KQL"],
      },
      {
        period: "2023 - 2024",
        title: "Transfero Academy",
        org: "Transfero",
        color: "teal",
        description:
          "Programa de formação que marcou minha entrada no mercado de software corporativo, conectando aprendizado técnico, produto e contexto de negócios.",
        tags: [".NET", "Software Engineering", "Product", "Business"],
      },
      {
        period: "2024 - atual",
        title: "Engenharia de Software",
        org: "FIAP",
        color: "lavender",
        description:
          "Formação em engenharia de software com interesse em arquitetura, sistemas distribuídos e boas práticas de desenvolvimento.",
        tags: ["Software Engineering", "Architecture", "SDLC"],
      },
      {
        period: "2022 - 2023",
        title: "Estagiário de Desenvolvimento",
        org: "OBInvest",
        color: "amber",
        description:
          "Participei da OBInvest, uma olimpíada brasileira de investimentos, enquanto cursava Técnico em Automação Industrial no CEFET-RJ. Contribuí com automações para comunicação com participantes e alterações pontuais no site da organização. A iniciativa já impactou 25.000+ participantes e 1.000+ escolas.",
        tags: ["Python", "Front-end"],
      },
    ],
    highlights: [
      { title: "Projeto 01", text: "Em breve.", tags: ["Em breve"] },
      { title: "Projeto 02", text: "Em breve.", tags: ["Em breve"] },
      { title: "Projeto 03", text: "Em breve.", tags: ["Em breve"] },
    ],
  },
  en: {
    nav: ["Home", "Journey", "Stack", "Projects", "About", "Contact"],
    eyebrow: "hello, i am",
    role: "software engineer",
    headline: "Code, curiosity, and projects that make a difference for someone.",
    intro:
      "I like creating useful, well-crafted software that is easy to evolve, combining technical quality and the fun of learning along the way.",
    projects: "See projects",
    journeyTitle: "Journey",
    journeyKicker: "Trajetória",
    journeyText: "A timeline of my path as a software engineer.",
    stackTitle: "Stack",
    stackText: "The main tools that show up in my day-to-day work.",
    highlightsTitle: "Projects & highlights",
    highlightsText: "Reserved space for projects I will publish soon.",
    aboutTitle: "How I work",
    aboutText:
      "I like learning while building, caring about the details without losing lightness, and collaborating on projects that make someone's life a little better.",
    contactTitle: "Want to build something useful together?",
    contactText:
      "I'm open to good conversations about technology, product, architecture, and opportunities where curiosity and quality move together.",
    email: "Send email",
    github: "View GitHub",
    footer: "Built with calm, energy drinks, and plenty of code.",
    principles: [
      "Practical curiosity",
      "Software that helps people",
      "Controlled delivery",
      "Fun in the process",
    ],
    journey: [
      {
        period: "2025 - present",
        title: "Software Engineer",
        org: "Transfero",
        color: "blue",
        description:
          "Work on the team responsible for back-office platforms and financial systems, developing services, APIs, and integrations. I also contribute to microservices, ETL processes, databases, distributed architecture, and event-driven applications.",
        tags: [".NET", "ASP.NET Core", "Microservices", "PostgreSQL", "Azure"],
      },
      {
        period: "2024",
        title: "Observability and Monitoring Intern",
        org: "Transfero",
        color: "green",
        description:
          "Creation of dashboards, alerts, and monitoring automations for critical high-volume transactional systems.",
        tags: ["Grafana", "New Relic", "Log Analytics", "Alerts", "KQL"],
      },
      {
        period: "2023 - 2024",
        title: "Transfero Academy",
        org: "Transfero",
        color: "teal",
        description:
          "Training program that marked my entry into corporate software development, connecting technical learning, product thinking, and business context.",
        tags: [".NET", "Software Engineering", "Product", "Business"],
      },
      {
        period: "2024 - present",
        title: "Software Engineering",
        org: "FIAP",
        color: "lavender",
        description:
          "Software engineering degree with interest in architecture, distributed systems, and software development best practices.",
        tags: ["Software Engineering", "Architecture", "SDLC"],
      },
      {
        period: "2022 - 2023",
        title: "Development Intern",
        org: "OBInvest",
        color: "amber",
        description:
          "I joined OBInvest, a Brazilian investment olympiad, while studying Industrial Automation at CEFET-RJ. I contributed automations for participant communication and small updates to the organization's website. The initiative has impacted 25,000+ participants and 1,000+ schools.",
        tags: ["Python", "Front-end"],
      },
    ],
    highlights: [
      { title: "Project 01", text: "Coming soon.", tags: ["Coming soon"] },
      { title: "Project 02", text: "Coming soon.", tags: ["Coming soon"] },
      { title: "Project 03", text: "Coming soon.", tags: ["Coming soon"] },
    ],
  },
};

const stacks = [
  {
    title: "Core",
    tools: [
      { name: ".NET", icon: SiDotnet },
      { name: "ASP.NET Core", icon: TbBrandCSharp },
      { name: "React", icon: SiReact },
      { name: "Node.js", icon: SiNodedotjs },
    ],
  },
  {
    title: "Data",
    tools: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Redis", icon: SiRedis },
      { name: "SQLite", icon: SiSqlite },
      { name: "Cosmos DB", icon: FaMicrosoft },
    ],
  },
  {
    title: "Cloud & Infra",
    tools: [
      { name: "Azure", icon: FaMicrosoft },
      { name: "Docker", icon: SiDocker },
      { name: "Kubernetes", icon: SiKubernetes },
      { name: "Git/GitHub", icon: SiGit },
    ],
  },
  {
    title: "Observability",
    tools: [
      { name: "Grafana", icon: SiGrafana },
      { name: "New Relic", icon: SiNewrelic },
      { name: "Azure Log Analytics", icon: FaMicrosoft },
    ],
  },
];

function SectionHeader({ accent, title, kicker }) {
  return (
    <div className="section-header">
      <span className="accent-line" />
      <p>{accent}</p>
      <h2>{title}</h2>
      {kicker ? <span>{kicker}</span> : null}
    </div>
  );
}

export function App() {
  const [lang, setLang] = useState("pt");
  const t = content[lang];
  const navTargets = useMemo(
    () => ["home", "journey", "stack", "projects", "about", "contact"],
    [],
  );

  return (
    <main className="site-shell" id="home">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Miguel Monteiro">
          MM
        </a>
        <nav aria-label="Main navigation">
          {t.nav.map((item, index) => (
            <a key={item} href={`#${navTargets[index]}`}>
              {item}
            </a>
          ))}
        </nav>
        <div className="language-switch" aria-label="Language selector">
          <button className={lang === "pt" ? "active" : ""} onClick={() => setLang("pt")}>
            PT
          </button>
          <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>
            EN
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="dot-grid" aria-hidden="true" />
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>
            Miguel
            <br />
            Monteiro<span>.</span>
          </h1>
          <p className="role">{t.role}</p>
          <p className="headline">{t.headline}</p>
          <p className="intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">
              {t.projects}
              <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="socials" aria-label="Social links">
            <a href="https://github.com/MiguelMonteiroo" aria-label="GitHub">
              <Github size={22} />
            </a>
            <a href="mailto:monteiro.miguel9752@gmail.com" aria-label="Email">
              <Mail size={22} />
            </a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span className="shape quarter green" />
          <span className="shape square lavender" />
          <span className="shape circle blue" />
          <span className="shape block teal" />
          <span className="shape small amber" />
          <span className="shape node one" />
          <span className="shape node two" />
          <span className="shape node three" />
          <span className="shape line vertical" />
          <span className="shape line horizontal" />
          <span className="shape line angled" />
          <span className="shape dots" />
        </div>
      </section>

      <section className="journey section" id="journey">
        <aside>
          <SectionHeader accent={t.journeyKicker} title={t.journeyTitle} />
          <p>{t.journeyText}</p>
        </aside>
        <div className="timeline">
          {t.journey.map((item) => (
            <article className={`timeline-item ${item.color}`} key={`${item.title}-${item.period}`}>
              <time>{item.period}</time>
              <div>
                <h3>{item.title}</h3>
                <strong>{item.org}</strong>
                <p>{item.description}</p>
                <ul>
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="stack section" id="stack">
        <aside>
          <SectionHeader accent="Stack" title={t.stackTitle} />
          <p>{t.stackText}</p>
        </aside>
        <div className="stack-grid">
          {stacks.map(({ title, tools }) => (
            <article className="stack-card" key={title}>
              <h3>{title}</h3>
              <ul className="tool-list">
                {tools.map(({ name, icon: Icon }) => (
                  <li key={name} title={name}>
                    <Icon aria-hidden="true" />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="projects section" id="projects">
        <aside>
          <SectionHeader accent="Highlights" title={t.highlightsTitle} />
          <p>{t.highlightsText}</p>
        </aside>
        <div className="project-grid">
          {t.highlights.map((project) => (
            <article className="project-card is-coming-soon" key={project.title}>
              <Code2 size={28} />
              <h3>{project.title}</h3>
              <p>{project.text}</p>
              <ul>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="about section" id="about">
        <div className="about-panel">
          <BriefcaseBusiness size={30} />
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutText}</p>
        </div>
        <div className="principles">
          {t.principles.map((principle) => (
            <span key={principle}>{principle}</span>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-shapes" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
        </div>
        <div className="contact-links">
          <a href="mailto:monteiro.miguel9752@gmail.com">
            <Mail size={18} />
            {t.email}
          </a>
          <a href="https://github.com/MiguelMonteiroo">
            <Github size={18} />
            {t.github}
          </a>
        </div>
      </section>

      <footer>
        <span>© 2026 Miguel Monteiro</span>
        <span>{t.footer}</span>
      </footer>
    </main>
  );
}
