"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { caseStudiesByLocale, portfolioContent, type Locale } from "@/data/portfolio-content";

const sections = ["home", "about", "projects", "experience", "stack", "contact"] as const;

type SectionId = (typeof sections)[number];

const stackIcons: Record<string, ReactNode> = {
  "Front-End": <Code2 size={16} />,
  Styling: <Sparkles size={16} />,
  "E-commerce": <BriefcaseBusiness size={16} />,
  "Back-End": <Code2 size={16} />,
  Ferramentas: <Sparkles size={16} />,
  Tools: <Sparkles size={16} />,
};

export function PortfolioPage() {
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === "undefined") {
      return "pt";
    }
    const searchLang = new URLSearchParams(window.location.search).get("lang");
    if (searchLang === "pt" || searchLang === "en") {
      return searchLang;
    }
    const saved = window.localStorage.getItem("portfolio:locale");
    return saved === "en" ? "en" : "pt";
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const content = useMemo(() => portfolioContent[locale], [locale]);
  const studies = useMemo(() => caseStudiesByLocale[locale], [locale]);

  const handleLocale = (next: Locale) => {
    setLocale(next);
    window.localStorage.setItem("portfolio:locale", next);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen bg-[#0a0c11] text-zinc-100 selection:bg-violet-500/30">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0a0c11]/85 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#home" className="text-sm font-semibold tracking-wide text-zinc-200">
            Rafael Friedel
          </a>

          <nav className="hidden items-center gap-7 text-sm text-zinc-300 md:flex">
            {sections.map((section) => (
              <a
                key={section}
                href={`#${section}`}
                className="transition hover:text-white"
              >
                {content.nav[section as SectionId]}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => handleLocale("pt")}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                locale === "pt" ? "bg-white text-black" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => handleLocale("en")}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                locale === "en" ? "bg-white text-black" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-lg border border-white/10 p-2 text-zinc-100 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#090b10] px-5 py-4 md:hidden">
            <nav className="mb-4 flex flex-col gap-3 text-sm text-zinc-200">
              {sections.map((section) => (
                <a key={section} href={`#${section}`} onClick={closeMenu}>
                  {content.nav[section as SectionId]}
                </a>
              ))}
            </nav>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleLocale("pt")}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  locale === "pt" ? "bg-white text-black" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                }`}
              >
                PT
              </button>
              <button
                type="button"
                onClick={() => handleLocale("en")}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  locale === "en" ? "bg-white text-black" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-6xl px-5 pb-16 pt-28 md:px-8 md:pt-32">
        <section id="home" className="relative overflow-hidden rounded-3xl bg-[#10131a] p-8 md:p-12">
          <div className="absolute -left-16 -top-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

          <div className="relative">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              {content.hero.availability}
            </p>
            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
              {content.hero.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
              {content.hero.subtitle}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-zinc-300">
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} />
                {content.hero.location}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-5 py-2.5 text-sm font-medium text-white transition hover:brightness-110"
              >
                {content.hero.viewProjects}
              </a>
              <a
                href={locale === "pt" ? "/cv-rafael-friedel-pt.pdf" : "/cv-rafael-friedel-en.pdf"}
                download
                className="rounded-full border border-white/20 px-5 py-2.5 text-sm text-zinc-200 transition hover:border-white/50 hover:text-white"
              >
                {content.hero.downloadResume}
              </a>
              <a
                href="https://github.com/Rafael-Friedel-cad"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-4 py-2.5 text-sm text-zinc-200 transition hover:border-white/50 hover:text-white"
                aria-label="GitHub profile"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/rafael-friedel/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-4 py-2.5 text-sm text-zinc-200 transition hover:border-white/50 hover:text-white"
                aria-label="LinkedIn profile"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="mt-20">
          <h2 className="text-2xl font-semibold text-white md:text-3xl">{content.about.title}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {content.about.points.map((point) => (
              <p key={point} className="text-zinc-300">
                {point}
              </p>
            ))}
          </div>
        </section>

        <section id="projects" className="mt-20">
          <h2 className="text-2xl font-semibold text-white md:text-3xl">{content.projects.title}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {content.projects.items.map((project) => (
              <article
                key={project.name}
                className="group overflow-hidden rounded-2xl bg-[#121722] transition hover:-translate-y-1 hover:bg-[#161c29]"
              >
                <div className="relative h-44">
                  <Image
                    src={project.image}
                    alt={`${project.name} project cover`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs uppercase tracking-wide text-zinc-400">{project.category}</p>
                  <h3 className="mt-2 text-lg font-semibold text-white">{project.name}</h3>
                  <p className="mt-2 text-sm text-zinc-300">{project.description}</p>
                  <p className="mt-3 text-xs text-zinc-500">{project.note}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-2 text-sm">
                    {project.projectUrl ? (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-zinc-100 transition hover:bg-white/20"
                      >
                        {content.projects.viewProject} <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <span className="inline-flex items-center rounded-full border border-white/10 px-3 py-1.5 text-zinc-500">
                        {content.projects.privateCode}
                      </span>
                    )}

                    {project.codeUrl ? (
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-zinc-300 transition hover:text-white"
                      >
                        {content.projects.viewCode} <ArrowUpRight size={14} />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <h2 className="text-2xl font-semibold text-white md:text-3xl">{content.caseStudies.title}</h2>
          <p className="mt-3 max-w-2xl text-zinc-300">{content.caseStudies.intro}</p>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {studies.map((study) => (
              <article key={study.slug} className="rounded-2xl bg-[#121722] p-5">
                <h3 className="text-lg font-semibold text-white">{study.title}</h3>
                <p className="mt-2 text-sm text-zinc-300">{study.summary}</p>
                <Link
                  href={`/case-studies/${study.slug}?lang=${locale}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm text-blue-300 transition hover:text-blue-200"
                >
                  {content.caseStudies.readMore} <ArrowUpRight size={14} />
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs text-zinc-500">{content.caseStudies.confidentiality}</p>
        </section>

        <section id="experience" className="mt-20">
          <h2 className="text-2xl font-semibold text-white md:text-3xl">{content.experience.title}</h2>
          <div className="relative mt-8 space-y-8 before:absolute before:left-2 before:top-1 before:h-[calc(100%-8px)] before:w-px before:bg-white/10">
            {content.experience.items.map((item) => (
              <article key={item.company} className="relative pl-8">
                <span className="absolute left-0 top-1.5 h-4 w-4 rounded-full border border-blue-300/40 bg-blue-400/20" />
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold text-white">{item.company}</h3>
                  <span className="text-sm text-zinc-400">— {item.role}</span>
                </div>
                <p className="mt-1 text-sm text-zinc-400">
                  {item.period} · {item.model}
                </p>
                <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility}>• {responsibility}</li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <span key={tech} className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-zinc-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="stack" className="mt-20">
          <h2 className="text-2xl font-semibold text-white md:text-3xl">{content.stack.title}</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {content.stack.categories.map((category) => (
              <article key={category.name} className="rounded-2xl bg-[#121722] p-5">
                <h3 className="inline-flex items-center gap-2 text-base font-semibold text-white">
                  {stackIcons[category.name] ?? <Code2 size={16} />}
                  {category.name}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-sm text-zinc-300">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <h2 className="text-2xl font-semibold text-white md:text-3xl">{content.education.title}</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {content.education.items.map((item) => (
              <article key={item} className="rounded-2xl bg-[#121722] p-4 text-sm text-zinc-200">
                <div className="inline-flex items-center gap-2">
                  <GraduationCap size={16} className="text-blue-300" />
                  {item}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="mt-20 rounded-3xl bg-[#111520] p-8 md:p-10">
          <h2 className="text-3xl font-semibold text-white">{content.contact.title}</h2>
          <p className="mt-3 max-w-2xl text-zinc-300">{content.contact.description}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="mailto:rafael.friedel.dev@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-white text-black px-4 py-2.5 text-sm font-medium transition hover:opacity-90"
            >
              <Mail size={15} />
              {content.contact.ctaEmail}
            </a>
            <a
              href="https://www.linkedin.com/in/rafael-friedel/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm text-zinc-200 transition hover:border-white/50 hover:text-white"
            >
              <ArrowUpRight size={15} />
              {content.contact.ctaLinkedIn}
            </a>
            <a
              href="https://github.com/Rafael-Friedel-cad"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm text-zinc-200 transition hover:border-white/50 hover:text-white"
            >
              <ArrowUpRight size={15} />
              {content.contact.ctaGitHub}
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-5 py-6 text-center text-sm text-zinc-500 md:px-8">
        <p className="inline-flex items-center gap-2">
          <Languages size={14} /> {content.footer}
        </p>
      </footer>
    </div>
  );
}
