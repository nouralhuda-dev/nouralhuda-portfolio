"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const projects = [
  {
    title: "Personal Portfolio",
    category: "01 / WEB EXPERIENCE",
    image: "/projects/personal-portfolio.png",
    alt: "Original burgundy developer portfolio homepage",
    description:
      "A responsive home for my work, built with Next.js, TypeScript, and Tailwind CSS. Designed to connect thoughtful visuals with a clear, accessible experience.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    source: "https://github.com/nouralhuda-dev/nouralhuda-portfolio",
  },
  {
    title: "Monster Arena",
    category: "02 / SOFTWARE & PLAY",
    image: "/projects/monster-arena.png",
    alt: "Monster Arena C++ battle code in Visual Studio Code",
    description:
      "A C++ console game where players build monster teams and use special abilities in turn-based battles against a computer opponent. A study in game logic, file handling, and problem solving.",
    tags: ["C++", "Game logic", "File I/O"],
    source: null,
  },
];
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
type Panel = "about" | "skills" | "contact" | "project" | null;

export default function Home() {
  const [room, setRoom] = useState<"gallery" | "desk">("gallery");
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [warmLight, setWarmLight] = useState(true);
  const [panel, setPanel] = useState<Panel>(null);
  const [projectIndex, setProjectIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const project = projects[projectIndex];

  useEffect(() => {
    const element = dialog.current;
    if (!element || !panel) return;
    element.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [panel]);

  function showProject(index: number) {
    setProjectIndex(index);
    setPanel("project");
  }

  return (
    <main className={`studio ${warmLight ? "lights-on" : "lights-soft"}`}>
      <a className="skip-link" href="#experience">
        Skip to the studio
      </a>
      <header className="site-header">
        <a
          className="wordmark"
          href="#home"
          onClick={() => setRoom("gallery")}
          aria-label="Nour Alhuda, home"
        >
          NA<span>.</span>
        </a>
        <span className="header-note">THE DIGITAL STUDIO OF NOUR ALHUDA</span>
        <a className="availability" href="mailto:nouralhuda.dev@gmail.com">
          <span />
          Let’s work together <span aria-hidden="true">↗</span>
        </a>
      </header>
      <section
        className="experience"
        id="experience"
        aria-label="Interactive portfolio studio"
      >
        <div className="room-heading" id="home">
          <p className="eyebrow">DESIGN. DEVELOP. INNOVATE.</p>
          <h1>
            Nour Alhuda
            <br />
            <em>Alsheblac.</em>
          </h1>
          <p className="introduction">
            Web developer. Creative thinker.
            <br />
            Building thoughtful digital experiences.
          </p>
          <button className="text-link" onClick={() => setPanel("about")}>
            A little about me <span aria-hidden="true">↗</span>
          </button>
          <div className="room-caption">
            <span className="tiny-star" aria-hidden="true">
              ✳
            </span>
            <p>
              A small space.
              <br />
              <strong>A world of possibilities.</strong>
            </p>
          </div>
        </div>
        <div
          className={`scene ${room === "desk" ? "desk-view" : "gallery-view"}`}
        >
          <div className="wall-lines" aria-hidden="true" />
          <div className="scene-topline">
            <span>
              {room === "gallery"
                ? "01 — THE PROJECT GALLERY"
                : "02 — AT MY DESK"}
            </span>
            <button
              className="light-switch"
              onClick={() => setWarmLight(!warmLight)}
              aria-pressed={warmLight}
              aria-label="Warm lighting"
            >
              {warmLight ? "☼" : "☾"} <span>Lighting</span>
            </button>
          </div>
          {room === "gallery" ? (
            <div className="gallery-interior" key="gallery">
              <div className={`cabinet ${doorsOpen ? "cabinet-open" : ""}`}>
                <div className="cabinet-inside">
                  <div className="cabinet-sign" aria-hidden="true">
                    SELECTED WORKS <span>VOL. 01 — 2026</span>
                  </div>
                  <div className="shelf shelf-top">
                    <div className="decor-books" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                    <button
                      className="project-object portfolio-object"
                      onClick={() => showProject(0)}
                      disabled={!doorsOpen}
                    >
                      <span className="mini-browser" aria-hidden="true">
                        <span>● ● ●</span>
                        <strong>
                          Nour
                          <br />
                          <em>Alhuda.</em>
                        </strong>
                        <i>DESIGN · DEVELOP · INNOVATE</i>
                      </span>
                      <span className="object-label">
                        Personal Portfolio <span>↗</span>
                      </span>
                    </button>
                    <div className="orb" aria-hidden="true" />
                  </div>
                  <div className="shelf shelf-bottom">
                    <div className="sculpture" aria-hidden="true">
                      <span />
                      <span />
                    </div>
                    <button
                      className="project-object arena-object"
                      onClick={() => showProject(1)}
                      disabled={!doorsOpen}
                    >
                      <span className="game-case" aria-hidden="true">
                        <span>C++ / CONSOLE GAME</span>
                        <strong>
                          MONSTER
                          <br />
                          ARENA
                        </strong>
                        <i>✦</i>
                      </span>
                      <span className="object-label">
                        Monster Arena <span>↗</span>
                      </span>
                    </button>
                    <div className="stacked-books" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                  <span className="cabinet-base" aria-hidden="true">
                    CRAFTED WITH CURIOSITY.
                  </span>
                </div>
                <div className="door door-left" aria-hidden="true">
                  <span className="door-panel" />
                  <i />
                </div>
                <div className="door door-right" aria-hidden="true">
                  <span className="door-panel" />
                  <i />
                </div>
                {!doorsOpen && (
                  <button
                    className="open-cabinet"
                    onClick={() => setDoorsOpen(true)}
                  >
                    <span>Step inside</span>
                    <strong>
                      Open my work <span aria-hidden="true">↗</span>
                    </strong>
                  </button>
                )}
              </div>
              <div className="cabinet-feet" aria-hidden="true">
                <i />
                <i />
              </div>
              <p className="scene-hint">
                {doorsOpen
                  ? "Choose an object to explore the project."
                  : "A collection of ideas, brought to life."}
              </p>
              {doorsOpen && (
                <button
                  className="close-cabinet"
                  onClick={() => setDoorsOpen(false)}
                >
                  Close the cabinet <span aria-hidden="true">↙</span>
                </button>
              )}
            </div>
          ) : (
            <div className="desk-interior" key="desk">
              <div className="desk-print" aria-hidden="true">
                <span>
                  MAKE
                  <br />
                  <em>something</em>
                  <br />
                  MEANINGFUL.
                </span>
                <small>NOUR ALHUDA — DIGITAL STUDIO</small>
              </div>
              <div className="desk-surface">
                <button
                  className="laptop desk-object"
                  onClick={() => setPanel("skills")}
                  aria-label="Open laptop to explore my skills"
                >
                  <span className="laptop-screen">
                    <span className="terminal-dots">● ● ●</span>
                    <code>
                      <span>const</span> developer = &#123;
                      <br />
                      &nbsp; creativity: <b>true</b>,<br />
                      &nbsp; curiosity: <b>&quot;always&quot;</b>
                      <br />
                      &#125;;
                    </code>
                    <span className="terminal-status">● Ready to build.</span>
                  </span>
                  <span className="laptop-keyboard" />
                  <span className="desk-object-label">My toolkit ↗</span>
                </button>
                <button
                  className="notebook desk-object"
                  onClick={() => setPanel("about")}
                  aria-label="Open notebook to read about me"
                >
                  <span className="notebook-spine" />
                  <span className="notebook-cover">
                    A few
                    <br />
                    <em>words</em>
                    <br />
                    about me.<small>N / A</small>
                  </span>
                  <span className="desk-object-label">My story ↗</span>
                </button>
                <div className="coffee-cup" aria-hidden="true">
                  <i />
                </div>
                <button
                  className="business-card desk-object"
                  onClick={() => setPanel("contact")}
                  aria-label="Open contact card"
                >
                  <strong>Let’s create.</strong>
                  <span>Nour Alhuda Alsheblac</span>
                  <small>WEB DEVELOPER ↗</small>
                </button>
                <div className="pencil" aria-hidden="true" />
              </div>
              <p className="scene-hint">
                The laptop, notebook, and card have a story to tell.
              </p>
            </div>
          )}
          <div className="floor" aria-hidden="true" />
        </div>
      </section>
      <footer className="studio-footer">
        <p>
          DALLAS, TEXAS <span> / </span> OPEN TO POSSIBILITIES
        </p>
        <nav className="room-nav" aria-label="Explore the portfolio">
          <button
            aria-pressed={room === "gallery"}
            onClick={() => setRoom("gallery")}
          >
            <span aria-hidden="true">▥</span> Project gallery
          </button>
          <button
            aria-pressed={room === "desk"}
            onClick={() => setRoom("desk")}
          >
            <span aria-hidden="true">▱</span> My desk
          </button>
          <button onClick={() => setPanel("contact")}>
            <span aria-hidden="true">↗</span> Contact
          </button>
        </nav>
        <span className="footer-signature">Made with intention. © 2026</span>
      </footer>
      <dialog
        ref={dialog}
        className={`detail-dialog ${panel === "about" ? "notebook-dialog" : ""}`}
        onCancel={() => setPanel(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setPanel(null);
        }}
        aria-labelledby="panel-title"
      >
        <div className="dialog-shell">
          <button
            className="dialog-close"
            onClick={() => setPanel(null)}
            aria-label="Close details"
          >
            ×
          </button>
          {panel === "project" && (
            <article className="project-detail">
              <div className="project-visual">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(min-width: 850px) 50vw, 90vw"
                  className="project-screenshot"
                />
              </div>
              <div className="project-copy">
                <p className="eyebrow">{project.category}</p>
                <h2 id="panel-title">{project.title}</h2>
                <p>{project.description}</p>
                <ul className="skill-tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                {project.source && (
                  <a
                    className="solid-link"
                    href={project.source}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View source code <span aria-hidden="true">↗</span>
                  </a>
                )}
                <div className="project-pagination">
                  <button
                    onClick={() =>
                      setProjectIndex(
                        (projectIndex + projects.length - 1) % projects.length,
                      )
                    }
                    aria-label="Previous project"
                  >
                    ←
                  </button>
                  <span aria-live="polite">
                    {String(projectIndex + 1).padStart(2, "0")} /{" "}
                    {String(projects.length).padStart(2, "0")}
                  </span>
                  <button
                    onClick={() =>
                      setProjectIndex((projectIndex + 1) % projects.length)
                    }
                    aria-label="Next project"
                  >
                    →
                  </button>
                </div>
              </div>
            </article>
          )}
          {panel === "about" && (
            <article className="about-detail">
              <div className="about-monogram" aria-hidden="true">
                N<span>A.</span>
                <small>THE PERSON BEHIND THE PIXELS</small>
              </div>
              <div className="panel-copy">
                <p className="eyebrow">01 / A LITTLE ABOUT ME</p>
                <h2 id="panel-title">
                  Technology meets
                  <br />
                  <em>creativity.</em>
                </h2>
                <p>
                  I’m Nour Alhuda Alsheblac, a web developer based in Dallas,
                  Texas. I enjoy turning ideas into thoughtful digital
                  experiences, solving problems, and building user-friendly
                  software.
                </p>
                <p>
                  My work brings together a love of design and a curiosity for
                  how things work.
                </p>
                <div className="education-note">
                  <span>EDUCATION</span>
                  <strong>Software Engineering</strong>
                  <p>Dallas College</p>
                </div>
                <button
                  className="text-link"
                  onClick={() => setPanel("skills")}
                >
                  Explore my toolkit ↗
                </button>
              </div>
            </article>
          )}
          {panel === "skills" && (
            <article className="panel-copy toolkit-detail">
              <p className="eyebrow">02 / THE DEVELOPER’S TOOLKIT</p>
              <h2 id="panel-title">
                Ideas need
                <br />
                <em>the right tools.</em>
              </h2>
              <p>
                The technologies I use to bring digital experiences to life.
              </p>
              <ul className="toolkit-grid">
                {skills.map((skill, index) => (
                  <li key={skill}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {skill}
                  </li>
                ))}
              </ul>
              <button
                className="text-link"
                onClick={() => {
                  setPanel(null);
                  setRoom("gallery");
                  setDoorsOpen(true);
                }}
              >
                See the tools at work ↗
              </button>
            </article>
          )}
          {panel === "contact" && (
            <article className="panel-copy contact-detail">
              <p className="eyebrow">03 / LET’S CONNECT</p>
              <h2 id="panel-title">
                Good things start
                <br />
                <em>with a hello.</em>
              </h2>
              <p>
                Have an idea in mind? I’m open to career opportunities and
                professional connections.
              </p>
              <a
                className="contact-email"
                href="mailto:nouralhuda.dev@gmail.com"
              >
                nouralhuda.dev@gmail.com <span aria-hidden="true">↗</span>
              </a>
              <a
                className="text-link"
                href="https://github.com/nouralhuda-dev"
                target="_blank"
                rel="noopener noreferrer"
              >
                Find me on GitHub ↗
              </a>
              <span className="contact-signature">Nour Alhuda Alsheblac</span>
            </article>
          )}
        </div>
      </dialog>
      <noscript>
        <div className="no-script">
          <h2>Nour Alhuda Alsheblac — Web Developer</h2>
          <p>
            Based in Dallas, Texas. My projects include a Next.js personal
            portfolio and Monster Arena, a C++ console game. Enable JavaScript
            to explore the interactive studio.
          </p>
          <a href="https://github.com/nouralhuda-dev">View my work on GitHub</a>
          <a href="mailto:nouralhuda.dev@gmail.com">Email me</a>
        </div>
      </noscript>
    </main>
  );
}
