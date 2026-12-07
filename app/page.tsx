export default function Home() {
  return (
    <main className="min-h-screen scroll-smooth bg-[#080c14] text-white">

      {/* Navigation */}
      <nav className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-5 border-b border-white/10 bg-[#080c14]/90 px-8 py-6 backdrop-blur-xl">
        <h2 className="text-2xl font-bold text-cyan-400">
          NA.
        </h2>

        <div className="flex flex-wrap gap-6 text-sm text-gray-300">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative flex min-h-[85vh] items-center overflow-hidden px-8"
      >
        <div className="absolute right-0 top-10 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />

        <div className="relative mx-auto w-full max-w-6xl">
          <p className="mb-6 tracking-[0.3em] text-cyan-400">
            HELLO, WORLD.
          </p>

          <h1 className="text-5xl font-bold md:text-8xl">
            Nour Alhuda
            <br />
            Alsheblac<span className="text-cyan-400">.</span>
          </h1>

          <h2 className="mt-6 text-2xl text-gray-300">
            Web Developer | Software Engineering
          </h2>

          <p className="mt-6 max-w-xl leading-relaxed text-gray-400">
            Passionate about building innovative software,
            modern websites, and meaningful digital experiences.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-cyan-400 px-8 py-4 font-bold text-black transition hover:bg-white"
            >
              Explore My Work
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-cyan-400 px-8 py-4 text-cyan-400 transition hover:bg-cyan-400/10"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-8 py-24">
        <p className="text-cyan-400">01 / ABOUT</p>

        <h2 className="mt-4 text-4xl font-bold">
          About Me
        </h2>

        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-400">
          I am a Software Engineering student at Dallas College,
          based in Texas. I enjoy solving problems, learning new
          technologies, and creating user-friendly applications.
          My goal is to build solutions that make a positive impact.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-6xl px-8 py-24">
        <p className="text-cyan-400">02 / TECHNOLOGIES</p>

        <h2 className="mt-4 text-4xl font-bold">
          Technologies I Work With
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            "C++",
            "HTML",
            "CSS",
            "JavaScript",
            "TypeScript",
            "React",
            "Next.js",
            "Tailwind CSS",
          ].map((skill) => (
            <div
              key={skill}
              className="rounded-xl border border-white/10 bg-white/5 p-6 text-center transition hover:border-cyan-400"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-6xl px-8 py-24">
        <p className="text-cyan-400">03 / PORTFOLIO</p>

        <h2 className="mt-4 text-4xl font-bold">
          Featured Projects
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">

          <article className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <p className="text-sm text-cyan-400">IN DEVELOPMENT</p>
            <h3 className="mt-4 text-2xl font-bold">Air Flw X</h3>
            <p className="mt-4 text-gray-400">
              A planned multilingual business website with
              service requests and online booking.
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <p className="text-sm text-cyan-400">C++ PROJECT</p>
            <h3 className="mt-4 text-2xl font-bold">Monster Arena</h3>
            <p className="mt-4 text-gray-400">
              A console-based battle game featuring monsters,
              special abilities, and automated opponents.
            </p>
          </article>

        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-8 py-24 text-center">
        <p className="text-cyan-400">04 / CONTACT</p>

        <h2 className="mt-4 text-5xl font-bold">
          Let&apos;s Build Something.
        </h2>

        <p className="mt-6 text-gray-400">
          Open to internships, career opportunities,
          and freelance projects.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="mailto:nouralhuda.dev@gmail.com"
            className="rounded-lg bg-cyan-400 px-8 py-4 font-bold text-black transition hover:bg-white"
          >
            Email Me
          </a>

          <a
            href="https://github.com/nouralhuda-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-cyan-400 px-8 py-4 text-cyan-400 transition hover:bg-cyan-400/10"
          >
            View GitHub
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 p-8 text-center text-sm text-gray-500">
        © 2026 Nour Alhuda Alsheblac
      </footer>

    </main>
  );
}
