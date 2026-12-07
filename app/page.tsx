"use client";
import { useEffect, useState } from "react";
export default function Home() {
  const code = `const developer = {
name: "Nour Alhuda",
focus: "Software Engineering",
location: "Texas, USA",
passion: "Building Solutions"
};`;

  const [typedCode, setTypedCode] = useState("");

  useEffect(() => {
    let index = 0;

    const timer = setInterval(() => {
      index++;
      setTypedCode(code.slice(0, index));

      if (index >= code.length) {
        clearInterval(timer);
      }
    }, 45);

    return () => clearInterval(timer);
  }, [code]);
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

  return (
    <main className="min-h-screen bg-[#100d10] text-[#f5f0eb]">

      {/* Navigation */}
      <nav className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-5 border-b border-white/10 bg-[#100d10]/90 px-8 py-6 backdrop-blur-xl">
        <a href="#home" className="text-2xl font-bold tracking-widest text-[#dba5b6]">
          NA.
        </a>

        <div className="flex flex-wrap gap-6 text-sm text-gray-300">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden px-8 py-28">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#800020]/40 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-6 text-sm tracking-[0.35em] text-[#dba5b6]">
              DESIGN. DEVELOP. INNOVATE.
            </p>

            <h1 className="text-5xl font-bold leading-tight md:text-7xl">
              Nour Alhuda
              <br />
              <span className="bg-gradient-to-r from-[#ce829a] to-[#f5f0eb] bg-clip-text text-transparent">
                Alsheblac.
              </span>
            </h1>

            <h2 className="mt-6 text-2xl text-gray-300">
              Web Developer | Software Engineering
            </h2>

            <p className="mt-6 max-w-xl leading-relaxed text-gray-400">
              Engineering ideas and building meaningful digital
              experiences through creativity, clean code,
              and modern technology.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-xl bg-[#800020] px-8 py-4 font-semibold transition hover:bg-[#a52a4d]"
              >
                Explore My Work
              </a>

              <a
                href="#contact"
                className="rounded-xl border border-[#ce829a] px-8 py-4 transition hover:bg-white/10"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Code Window */}
          <div className="rounded-2xl border border-[#ce829a]/30 bg-white/5 p-7 shadow-2xl transition duration-500 hover:-translate-y-2">
            <div className="mb-8 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
            </div>

            <pre className="min-h-[216px] overflow-x-auto text-sm leading-9 text-[#dba5b6]">
              {typedCode}
              <span className="animate-pulse">|</span>
            </pre>

            <p className="mt-5 animate-pulse text-green-400">
              ● Ready to build.
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl px-8 py-24">
        <p className="tracking-widest text-[#dba5b6]">01 / ABOUT</p>

        <h2 className="mt-5 text-4xl font-bold">
          Technology meets creativity.
        </h2>

        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-gray-400">
          I am a web developer based in Dallas, Texas,
          focused on building modern digital experiences,
          solving problems, and developing user-friendly software.
        </p>

        <div className="mt-8 text-gray-300">
          Education: Software Engineering — Dallas College
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-7xl px-8 py-24">
        <p className="tracking-widest text-[#dba5b6]">02 / TECHNOLOGIES</p>

        <h2 className="mt-5 text-4xl font-bold">
          My Technical Toolkit
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-5">
          {skills.map((skill) => (
            <div
              key={skill}
              className="rounded-xl border border-white/10 bg-white/5 p-6 text-center transition duration-300 hover:-translate-y-2 hover:border-[#ce829a]"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-7xl px-8 py-24">
        <p className="tracking-widest text-[#dba5b6]">03 / SELECTED WORK</p>

        <h2 className="mt-5 text-4xl font-bold">
          Featured Projects
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">

          <article className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#35101c] to-[#171217] p-8 transition duration-300 hover:-translate-y-2">
            <p className="text-sm text-[#dba5b6]">LIVE PROJECT</p>

            <h3 className="mt-5 text-2xl font-bold">
              Personal Portfolio
            </h3>

            <p className="mt-4 text-gray-400">
              A responsive developer portfolio built with
              Next.js, TypeScript, and Tailwind CSS.
            </p>

            <a
              href="https://github.com/nouralhuda-dev/nouralhuda-portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-[#dba5b6]"
            >
              View Source Code →
            </a>
          </article>

          <article className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#35101c] to-[#171217] p-8 transition duration-300 hover:-translate-y-2">
            <p className="text-sm text-[#dba5b6]">C++ APPLICATION</p>

            <h3 className="mt-5 text-2xl font-bold">
              Monster Arena
            </h3>

            <p className="mt-4 text-gray-400">
              A battle simulation featuring automated
              opponents, special abilities, and game logic.
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#35101c] to-[#171217] p-8 transition duration-300 hover:-translate-y-2">
            <p className="text-sm text-[#dba5b6]">IN PLANNING</p>

            <h3 className="mt-5 text-2xl font-bold">
              Air Flw X
            </h3>

            <p className="mt-4 text-gray-400">
              A multilingual business website planned
              for service requests and online bookings.
            </p>
          </article>

        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#800020]/10 px-8 py-28 text-center">
        <p className="tracking-widest text-[#dba5b6]">04 / CONTACT</p>

        <h2 className="mt-5 text-5xl font-bold">
          Let&apos;s Create Something Exceptional.
        </h2>

        <p className="mt-6 text-gray-400">
          Open to career opportunities and professional connections.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-5">
          <a
            href="mailto:nouralhuda.dev@gmail.com"
            className="rounded-xl bg-[#800020] px-8 py-4 transition hover:bg-[#a52a4d]"
          >
            Email Me
          </a>

          <a
            href="https://github.com/nouralhuda-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-[#ce829a] px-8 py-4 transition hover:bg-white/10"
          >
            View GitHub
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 p-8 text-center text-sm text-gray-500">
        © 2026 Nour Alhuda Alsheblac | Designed with purpose.
      </footer>

    </main>
  );
}
