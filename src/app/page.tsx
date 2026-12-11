
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Mail,
  Phone,
  FileDown,
  Sparkles,
  Terminal,
  Globe,
  Layers3,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";

const technologies = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
  "HTML5 & CSS3",
  "Git & GitHub",
  "Java",
  "Python",
  "ESP32",
  "C++",
];

const projects = [
  {
    number: "01",
    name: "Doctly-AI",
    category: "SMART INDIA HACKATHON 2025",
    description:
      "An AI-powered preventive healthcare awareness platform designed for rural and urban communities. It provides multilinguel healthcare information and AI- assisted interactions to make health awareness accessible to all.",
    stack: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB"],
    icon: Sparkles,
  },
  {
    number: "02",
    name: "AI INTERVIEW COACH",
    category: "AI / FULL STACK",
    description:
      "An AI-powered interview preparation platform that helps users practice technical and HR interviews through interactive conversations.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Groq AI"],
    icon: Sparkles,
    github: "https://github.com/sanskarb128-boop/AI-COACH",
    live: "https://ai-coach-one-ebon.vercel.app/",
  },
  {
    number: "03",
    name: "NETFLIMIX",
    category: "FRONTEND DEVELOPMENT",
    description:
      "A Netflix-inspired movie discovery application featuring movie search, favorites, detailed movie information and trailers.",
    stack: ["React", "Vite", "TMDB API", "CSS"],
    icon: Layers3,
    github: "https://github.com/sanskarb128-boop/MYFLIX.git",
    live: "https://myflix-beryl.vercel.app/",
  },
  {
    number: "04",
    name: "SKYCAST",
    category: "WEB DEVELOPMENT",
    description:
      "A responsive weather application that fetches real-time weather information using the OpenWeather API.",
    stack: ["HTML", "CSS", "JavaScript", "API"],
    icon: Globe,
    github: "https://github.com/sanskarb128-boop/SKYCAST.git",
    live: "https://sanskarb128-boop-weather-app.vercel.app/",
  },
  {
    number: "05",
    name: "AUTONOMUS ROVER",
    category: "ROBOTICS / EMBEDDED",
    description:
      "An autonomous maze-solving rover with obstacle detection, path memory, return-to-base functionality and mobile control.",
    stack: ["ESP32", "C++", "IoT", "Ultrasonic Sensors"],
    icon: Cpu,
    github: "https://github.com/sanskarb128-boop/ESP32-Autonomous-Maze-Solving-Rover.git",
    live: "",
  },
];

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/sanskarb128-boop",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sanskar-bhatt-37b76136b/",
    icon: FaLinkedinIn,
  },
  {
    name: "Email",
    href: "mailto:sanskarb128@gmail.com",
    icon: Mail,
  },
  {
    name: "Phone",
    href: "tel:+916351493605",
    icon: Phone,
  },
  {
    name: "Resume",
    href: "https://drive.google.com/file/d/1Z5AJHVjNYKviJ1Jd-y7wBwSaBi56pTmA/view?usp=sharing",
    icon: FileDown,
  }
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#09090b] text-white">
      {/* NAVBAR */}
      <header className="fixed top-0 z-50 w-full border-b border-white/[0.06] bg-[#09090b]/80 backdrop-blur-xl">
        <nav className="container-width flex h-20 items-center justify-between">
          <a href="#home" className="text-2xl font-black tracking-tighter">
            SB<span className="text-orange-400">.</span>
          </a>

          <div className="hidden items-center gap-9 text-sm text-zinc-400 md:flex">
            <a href="#home" className="nav-link">Home</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#projects" className="nav-link">Projects</a>
          </div>

          <a
            href="#contact"
            className="rounded-full border border-orange-400/40 px-5 py-2.5 text-sm font-medium text-orange-400 transition hover:bg-orange-400 hover:text-black"
          >
            Let&apos;s Talk <ArrowUpRight className="ml-1 inline" size={15} />
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="container-width relative flex min-h-screen items-center pt-24"
      >
        <div className="pointer-events-none absolute -right-40 top-32 h-96 w-96 rounded-full bg-orange-400/[0.08] blur-[120px]" />

        <div className="grid w-full items-center gap-16 py-20 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative z-10">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/[0.06] px-4 py-2 text-xs font-medium tracking-wide text-orange-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
              OPEN TO OPPORTUNITIES
            </div>

            <p className="mb-4 text-sm font-medium tracking-[0.3em] text-zinc-500 uppercase">
              Hello, I&apos;m
            </p>

            <h1 className="text-5xl font-bold leading-[1.12] tracking-tight sm:text-7xl xl:text-8xl">
              Sanskar
              <br />
              <span className="text-orange-400">Bhatt.</span>
            </h1>

            <h2 className="mt-8 text-xl font-medium text-zinc-300 sm:text-2xl">
              Full-Stack Developer
              <span className="text-orange-400"> | </span>
              Software Engineer.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-zinc-400">
               I'm a Full-Stack Developer with a background in Robotics and
               Automation Engineering. My team secured First Runner-Up at
               the Smart India Hackathon 2025 National Finals. I enjoy
               building modern web applications, AI-powered solutions,
               and tech nology that solves real-world problems.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-orange-400 px-7 py-4 text-sm font-bold text-black transition hover:bg-orange-300"
              >
                Explore My Work
                <ArrowUpRight
                  size={18}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:border-orange-400 hover:text-orange-400"
              >
                Get In Touch <ArrowRight size={17} />
              </a>
              <a
                href="/Sanskar-Bhatt-Resume.pdf"
                download="Sanskar-Bhatt-Resume.pdf"
                className="inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:border-orange-400 hover:text-orange-400"
              >
                <FileDown size={17} />
                Download Resume
              </a>
            </div>

            <div className="mt-14 flex items-center gap-5">
              {socials.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={name}
                  className="text-zinc-500 transition hover:-translate-y-1 hover:text-orange-400"
                >
                  <Icon size={21} />
                </a>
              ))}
            </div>
          </div>

          {/* CODE CARD */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rounded-3xl bg-orange-400/[0.07] blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111113] shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <Terminal size={14} /> developer.ts
                </div>
              </div>

              <div className="space-y-5 p-7 font-mono text-sm sm:p-9">
                <p className="text-zinc-600">{"// A little about me"}</p>
                <p>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-sky-300">developer</span>{" "}
                  <span className="text-white">= {"{"}</span>
                </p>

                <div className="space-y-4 pl-5">
                  <p>
                    <span className="text-sky-300">name</span>:{" "}
                    <span className="text-orange-300">"Sanskar Bhatt"</span>,
                  </p>
                  <p>
                    <span className="text-sky-300">role</span>:{" "}
                    <span className="text-orange-300">"Full-Stack Dev"</span>,
                  </p>
                  <p>
                    <span className="text-sky-300">passion</span>:{" "}
                    <span className="text-orange-300">"Building things"</span>,
                  </p>
                  <p>
                    <span className="text-sky-300">focus</span>: [
                    <span className="text-orange-300">"Web"</span>,{" "}
                    <span className="text-orange-300">"AI"</span>,{" "}
                    <span className="text-orange-300">"IoT"</span>],
                  </p>
                  <p>
                    <span className="text-sky-300">learning</span>:{" "}
                    <span className="text-orange-300">"Always"</span>
                  </p>
                </div>

                <p className="text-white">{"}"}</p>
                <div className="border-t border-white/[0.07] pt-5">
                  <p className="text-zinc-600">// Ready to build something?</p>
                  <p className="mt-2 text-orange-400">
                    developer.createFuture();
                    <span className="ml-1 animate-pulse">|</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-5 hidden rounded-xl border border-white/10 bg-[#18181b] p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <Code2 className="text-orange-400" size={25} />
                <div>
                  <p className="text-sm font-bold">Code. Create. Innovate.</p>
                  <p className="text-xs text-zinc-500">Driven by curiosity.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <a
          href="#about"
          aria-label="Scroll to about section"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-zinc-500 transition hover:text-orange-400 md:block"
        >
          <ArrowDown className="animate-bounce" size={22} />
        </a>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-padding border-t border-white/[0.06]">
        <div className="container-width">
          <p className="section-label">01 / ABOUT ME</p>
          <div className="grid gap-12 lg:grid-cols-2">
            <h2 className="section-heading">
              Building with logic.
              <br />
              <span className="text-orange-400">Creating with purpose.</span>
            </h2>

            <div className="space-y-5 text-base leading-8 text-zinc-400">
              <p>
                I'm Sanskar Bhatt, a developer with a background in
                Robotics and Automation Engineering and a strong interest
                in full-stack development, AI, and software engineering.
              </p>

              <p>
                One of my proudest achievements was being part of the
                team that secured First Runner-Up at the Smart India
                Hackathon 2025 National Finals. We developed a
                multilingual healthcare awareness platform designed
                to make healthcare information more accessible to
                rural and urban communities. I contributed as a
                frontend developer and team member.
              </p>

            <p>
              Beyond hackathons, I've built projects involving
              full-stack web development, AI integrations, and
              embedded systems. I'm continuously learning and
              exploring technologies to build practical solutions.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-semibold text-orange-400 hover:text-orange-300"
            >
              Let's work together <ArrowUpRight size={17} />
            </a>
          </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section-padding border-t border-white/[0.06]">
        <div className="container-width">
          <p className="section-label">02 / TECH STACK</p>
          <h2 className="section-heading">
            Tools I work <span className="text-orange-400">with.</span>
          </h2>
          <p className="mt-5 max-w-xl leading-7 text-zinc-400">
            Technologies and tools I use to develop applications and bring
            ideas to life.
          </p>

          <div className="mt-12 flex flex-wrap gap-3">
            {technologies.map((technology) => (
              <div
                key={technology}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm text-zinc-300 transition hover:border-orange-400/50 hover:bg-orange-400/[0.06] hover:text-orange-400"
              >
                {technology}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section-padding border-t border-white/[0.06]">
        <div className="container-width">
          <p className="section-label">03 / SELECTED WORK</p>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <h2 className="section-heading">
              Projects I&apos;ve <span className="text-orange-400">built.</span>
            </h2>
            <a
              href="https://github.com/sanskarb128-boop"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-orange-400"
            >
              More on GitHub <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {projects.map((project) => {
              const Icon = project.icon;

              return (
                <article
                  key={project.number}
                  className="group rounded-2xl border border-white/[0.08] bg-[#111113] p-7 transition duration-300 hover:-translate-y-1 hover:border-orange-400/40 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono text-zinc-600">
                      / {project.number}
                    </span>
                    <Icon
                      size={27}
                      className="text-orange-400 transition group-hover:scale-110"
                    />
                  </div>

                  <p className="mt-9 text-[10px] font-bold tracking-[0.2em] text-zinc-400">
                    {project.category}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-orange-400">
                    {project.name}
                  </h3>

                  <p className="mt-4 min-h-20 text-sm leading-7 ">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-white/[0.05] px-3 py-1.5 text-xs text-zinc-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex gap-5 border-t border-white/[0.07] pt-6">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-orange-400"
                      >
                        <Code2 size={16} /> Source Code
                      </a>
                    )}

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-orange-400"
                      >
                        <ArrowUpRight size={16} /> Live Demo
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-padding border-t border-white/[0.06]">
        <div className="container-width text-center">
          <p className="section-label">04 / GET IN TOUCH</p>
          <h2 className="mx-auto max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Have an idea?
            <br />
            <span className="text-orange-400">Let&apos;s build it together.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg leading-7 text-zinc-400">
            I&apos;m open to opportunities, collaborations, and interesting
            projects. Feel free to reach out.
          </p>

          <a
            href="mailto:sanskarb128@gmail.com"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-orange-400 px-8 py-4 font-bold text-black transition hover:bg-orange-300"
          >
            <Mail size={18} /> Say Hello <ArrowUpRight size={18} />
          </a>

          <div className="mt-10 flex justify-center gap-6">
            {socials.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                className="text-zinc-500 transition hover:text-orange-400"
                aria-label={name}
              >
                <Icon size={22} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.06] py-8">
        <div className="container-width flex flex-col items-center justify-between gap-4 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Sanskar Bhatt. All rights reserved.
          </p>
          <a href="#home" className="transition hover:text-orange-400">
            Back to top ↑
          </a>
          <p>Designed & built with code.</p>
        </div>
      </footer>
    </main>
  );
}
