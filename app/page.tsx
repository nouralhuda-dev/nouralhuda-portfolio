"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type IconName = "arrow" | "github" | "mail" | "code" | "screen" | "refresh";
function Icon({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),
    github: (
      <>
        <path d="M9 19c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-3c3-.3 6-1.5 6-6a4.6 4.6 0 0 0-1.3-3.2A4.3 4.3 0 0 0 18.6 2S17.5 1.7 15 3.3a12 12 0 0 0-6 0C6.5 1.7 5.4 2 5.4 2a4.3 4.3 0 0 0-.1 3.8A4.6 4.6 0 0 0 4 9c0 4.5 3 5.7 6 6a3.5 3.5 0 0 0-1 3v4" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
    code: (
      <>
        <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18" />
      </>
    ),
    screen: (
      <>
        <rect x="2" y="3" width="15" height="12" rx="2" />
        <path d="M6 20h8m-4-5v5" />
        <rect x="17" y="9" width="5" height="12" rx="1" />
      </>
    ),
    refresh: (
      <>
        <path d="M20 7a9 9 0 1 0 1 9M20 2v6h-6" />
      </>
    ),
  };
  return (
    <svg
      className={`icon ${className}`}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const skills = [
  "C++",
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Git",
  "GitHub",
];
const projects = [
  {
    title: "Personal Portfolio",
    category: "WEB DEVELOPMENT",
    image: "/projects/personal-portfolio.png",
    alt: "Homepage of Nour Alhuda’s burgundy developer portfolio",
    description:
      "A responsive website that brings my projects, skills, and contact information together in one clear experience.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    source: "https://github.com/nouralhuda-dev/nouralhuda-portfolio",
    overview:
      "Built with reusable components and layouts that adapt to different screen sizes. The focus is clear navigation, readable content, and making it easy to explore my work.",
  },
  {
    title: "Monster Arena",
    category: "SOFTWARE DEVELOPMENT",
    image: "/projects/monster-arena.png",
    alt: "Monster Arena battle code in Visual Studio Code",
    description:
      "A C++ console game where players assemble monster teams and use special abilities in turn-based battles against a computer opponent.",
    tags: ["C++", "Game Logic", "File I/O"],
    source: null,
    overview:
      "The project combines team selection, special abilities, file handling, and computer opponent logic. I used it to practice organizing a larger program and turning game rules into working code.",
  },
];
const services: { title: string; description: string; icon: IconName }[] = [
  {
    title: "Website Development",
    description:
      "Thoughtful websites that present your business, personal brand, or ideas with clarity.",
    icon: "code",
  },
  {
    title: "Responsive Design",
    description:
      "Flexible layouts that feel easy to use on phones, tablets, and larger screens.",
    icon: "screen",
  },
  {
    title: "Website Updates",
    description:
      "Content, layout, and styling improvements that keep your website clear and up to date.",
    icon: "refresh",
  },
];

const code = `const developer = {
  name: "Nour Alhuda",
  focus: "Software Engineering",
  location: "Dallas, Texas",
  passion: "Building Solutions"
};`;

export default function Home() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const animation = entry.target.animate(
            [
              { opacity: 0, transform: "translateY(16px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 550, easing: "cubic-bezier(.2,.65,.3,1)" },
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08 },
    );
    root.current
      ?.querySelectorAll("[data-reveal]")
      .forEach((element) => observer.observe(element));
    const stopMotion = () => {
      if (motion.matches) {
        observer.disconnect();
        animations.forEach((animation) => animation.cancel());
      }
    };
    motion.addEventListener("change", stopMotion);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      motion.removeEventListener("change", stopMotion);
    };
  }, []);

  return (
    <main ref={root} className="portfolio" id="home">
      <a className="skip-link" href="#projects">
        Skip to projects
      </a>
      <header className="site-header">
        <nav className="navigation content-width" aria-label="Main navigation">
          <a className="logo" href="#home" aria-label="Nour Alhuda, home">
            NA<span>.</span>
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#services">Services</a>
          </div>
          <a className="nav-contact" href="#contact">
            Let’s talk <Icon name="arrow" />
          </a>
        </nav>
      </header>

      <section className="hero section-pad" aria-labelledby="hero-title">
        <div className="hero-glow" aria-hidden="true" />
        <div className="content-width hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">DESIGN. DEVELOP. INNOVATE.</p>
            <h1 id="hero-title">
              Nour Alhuda
              <br />
              <span>Alsheblac.</span>
            </h1>
            <p className="hero-role">
              Web Developer <span aria-hidden="true">•</span> Creative Problem
              Solver
            </p>
            <p className="hero-description">
              I turn ideas into clean, thoughtful websites and software.
            </p>
            <div className="button-row">
              <a className="button button-primary" href="#projects">
                Explore My Work <Icon name="arrow" />
              </a>
              <a
                className="button button-outline"
                href="mailto:nouralhuda.dev@gmail.com"
              >
                Let’s Work Together <Icon name="mail" />
              </a>
            </div>
            <p className="hero-location">
              Based in Dallas, Texas <span aria-hidden="true">/</span> Built
              with intention.
            </p>
          </div>
          <div className="code-card" aria-label="Developer profile in code">
            <div className="code-toolbar">
              <span className="window-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>developer.ts</span>
              <Icon name="code" />
            </div>
            <pre>
              <code>{code}</code>
            </pre>
            <div className="code-footer">
              <span className="status">
                <i aria-hidden="true" />
                Ready to build.
              </span>
              <span>IDEAS → EXPERIENCES</span>
            </div>
          </div>
        </div>
      </section>

      <section
        className="content-width section-block about-section"
        id="about"
        aria-labelledby="about-title"
        data-reveal
      >
        <div>
          <p className="eyebrow">01 / ABOUT</p>
          <h2 id="about-title">
            Technology meets
            <br />
            <span>creativity.</span>
          </h2>
        </div>
        <div className="about-copy">
          <p>
            I’m Nour Alhuda Alsheblac, a web developer based in Dallas, Texas. I
            focus on building modern digital experiences, solving problems, and
            developing user-friendly software.
          </p>
          <p>
            I care about the details: clear layouts, thoughtful interactions,
            and code that brings an idea to life.
          </p>
          <div className="education">
            <span>EDUCATION</span>
            <strong>Software Engineering</strong>
            <p>Dallas College</p>
          </div>
        </div>
      </section>

      <section
        className="content-width section-block"
        id="skills"
        aria-labelledby="skills-title"
        data-reveal
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / TECHNOLOGIES</p>
            <h2 id="skills-title">My Technical Toolkit</h2>
          </div>
          <p>The tools behind the ideas.</p>
        </div>
        <ul className="skills-grid">
          {skills.map((skill, index) => (
            <li key={skill}>
              <span className="skill-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{skill}</span>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="content-width section-block"
        id="projects"
        aria-labelledby="projects-title"
      >
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow">03 / SELECTED WORK</p>
            <h2 id="projects-title">Featured Projects</h2>
          </div>
          <p>A closer look at what I build.</p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title} data-reveal>
              <div className="project-image">
                <div className="project-image-bar" aria-hidden="true">
                  <span>0{index + 1} / SELECTED PROJECT</span>
                  <Icon name="arrow" />
                </div>
                <div className="project-image-inner">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 1100px) 520px, (min-width: 760px) 44vw, 88vw"
                    className="project-screenshot"
                  />
                </div>
              </div>
              <div className="project-body">
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="tags" aria-label="Technologies used">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <details className="project-details">
                  <summary>
                    Project overview <span aria-hidden="true">+</span>
                  </summary>
                  <p>{project.overview}</p>
                </details>
                {project.source && (
                  <a
                    className="project-source"
                    href={project.source}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="github" />
                    View Code <Icon name="arrow" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="services-section"
        id="services"
        aria-labelledby="services-title"
      >
        <div className="content-width section-block">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow">04 / SERVICES</p>
              <h2 id="services-title">What I can help with.</h2>
            </div>
            <a className="text-link" href="mailto:nouralhuda.dev@gmail.com">
              Tell me about your project <Icon name="arrow" />
            </a>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title} data-reveal>
                <div className="service-top">
                  <Icon name={service.icon} />
                  <span>0{index + 1}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="contact-section"
        id="contact"
        aria-labelledby="contact-title"
        data-reveal
      >
        <div className="content-width">
          <p className="eyebrow">05 / LET’S CONNECT</p>
          <h2 id="contact-title">
            Your next idea.
            <br />
            <span>Let’s bring it to life.</span>
          </h2>
          <p>
            Open to career opportunities, creative projects, and professional
            connections.
          </p>
          <div className="button-row">
            <a
              className="button button-primary"
              href="mailto:nouralhuda.dev@gmail.com"
            >
              Let’s Work Together <Icon name="mail" />
            </a>
            <a
              className="button button-outline"
              href="https://github.com/nouralhuda-dev"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="github" />
              GitHub <Icon name="arrow" />
            </a>
          </div>
          <a className="email-address" href="mailto:nouralhuda.dev@gmail.com">
            nouralhuda.dev@gmail.com
          </a>
        </div>
      </section>
      <footer className="content-width site-footer">
        <a className="logo" href="#home" aria-label="Back to top">
          NA<span>.</span>
        </a>
        <p>© 2026 Nour Alhuda Alsheblac. Designed with purpose.</p>
        <a className="back-top" href="#home">
          Back to top <Icon name="arrow" />
        </a>
      </footer>
    </main>
  );
}
