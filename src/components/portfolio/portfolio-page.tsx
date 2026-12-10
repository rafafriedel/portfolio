"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Languages,
  FlaskConical,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Server,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import {
  caseStudiesByLocale,
  links,
  portfolioContent,
  type Locale,
  type StackCategoryId,
} from "@/data/portfolio-content";
import { useLocale } from "@/lib/use-locale";

const sections = ["home", "about", "projects", "experience", "stack", "contact"] as const;

type SectionId = (typeof sections)[number];

const stackIcons: Record<StackCategoryId, ReactNode> = {
  frontend: <Code2 size={16} />,
  styling: <Sparkles size={16} />,
  ecommerce: <BriefcaseBusiness size={16} />,
  backend: <Server size={16} />,
  tools: <Wrench size={16} />,
  personal: <FlaskConical size={16} />,
};

function LocaleSwitch({
  locale,
  label,
  onChange,
}: {
  locale: Locale;
  label: string;
  onChange: (next: Locale) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex gap-2">
      {(["pt", "en"] as const).map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          aria-pressed={locale === option}
          lang={option === "pt" ? "pt-BR" : "en"}
          className={`rounded-full px-3 py-1 text-xs font-medium transition ${
            locale === option ? "bg-white text-black" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
          }`}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function PortfolioPage() {
  const [locale, handleLocale] = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);
  const content = portfolioContent[locale];
  const studies = caseStudiesByLocale[locale];
  const whatsappHref = `${links.whatsapp}?lang=${locale}`;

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

          <div className="hidden md:block">
            <LocaleSwitch locale={locale} label={content.ui.languageLabel} onChange={handleLocale} />
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-lg border border-white/10 p-2 text-zinc-100 md:hidden"
            aria-label={menuOpen ? content.ui.closeMenu : content.ui.openMenu}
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
            <LocaleSwitch locale={locale} label={content.ui.languageLabel} onChange={handleLocale} />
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
                href={links.resume[locale]}
                download
                className="rounded-full border border-white/20 px-5 py-2.5 text-sm text-zinc-200 transition hover:border-white/50 hover:text-white"
              >
                {content.hero.downloadResume}
              </a>
              <a
                href={links.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-4 py-2.5 text-sm text-zinc-200 transition hover:border-white/50 hover:text-white"
                aria-label={content.ui.githubProfile}
              >
                GitHub
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-4 py-2.5 text-sm text-zinc-200 transition hover:border-white/50 hover:text-white"
                aria-label={content.ui.linkedinProfile}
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
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {content.projects.items.map((project) => (
              <article
                key={project.name}
                className="group overflow-hidden rounded-2xl bg-[#121722] transition hover:-translate-y-1 hover:bg-[#161c29]"
              >
                <div className="relative h-44">
                  <Image
                    src={project.image}
                    alt={content.ui.projectCoverAlt(project.name)}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs uppercase tracking-wide text-zinc-400">{project.category}</p>
                    {project.inProgress ? (
                      <span className="rounded-full border border-amber-300/30 bg-amber-400/10 px-2 py-0.5 text-[11px] text-amber-200">
                        {content.projects.inProgress}
                      </span>
                    ) : null}
                  </div>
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
                    ) : null}

                    {project.codeUrl ? (
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-zinc-100 transition hover:bg-white/20"
                      >
                        {content.projects.viewCode} <ArrowUpRight size={14} />
                      </a>
                    ) : null}

                    {!project.projectUrl && !project.codeUrl ? (
                      <span className="inline-flex items-center rounded-full border border-white/10 px-3 py-1.5 text-zinc-500">
                        {content.projects.privateCode}
                      </span>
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

        <section id="brands" className="mt-20">
          <h2 className="text-2xl font-semibold text-white md:text-3xl">{content.brands.title}</h2>
          <p className="mt-3 max-w-2xl text-zinc-300">{content.brands.intro}</p>
          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {content.brands.groups.map((group) => (
              <article key={group.platform} className="rounded-2xl bg-[#121722] p-5">
                <h3 className="text-base font-semibold text-white">{group.platform}</h3>
                {group.context ? <p className="mt-1 text-xs text-zinc-400">{group.context}</p> : null}
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((brand) => (
                    <li key={brand} className="rounded-full border border-white/10 px-3 py-1 text-sm text-zinc-200">
                      {brand}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="stack" className="mt-20">
          <h2 className="text-2xl font-semibold text-white md:text-3xl">{content.stack.title}</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {content.stack.categories.map((category) => (
              <article key={category.id} className="rounded-2xl bg-[#121722] p-5">
                <h3 className="inline-flex items-center gap-2 text-base font-semibold text-white">
                  {stackIcons[category.id]}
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
              <article key={item.name} className="rounded-2xl bg-[#121722] p-4 text-sm">
                <h3 className="inline-flex items-center gap-2 font-semibold text-white">
                  <GraduationCap size={16} className="text-blue-300" />
                  {item.name}
                </h3>
                <p className="mt-2 text-zinc-300">{item.detail}</p>
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-blue-300 transition hover:text-blue-200"
                  >
                    {content.education.visitSite} <ArrowUpRight size={14} />
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="mt-20 rounded-3xl bg-[#111520] p-8 md:p-10">
          <h2 className="text-3xl font-semibold text-white">{content.contact.title}</h2>
          <p className="mt-3 max-w-2xl text-zinc-300">{content.contact.description}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer nofollow"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-400"
            >
              <MessageCircle size={15} />
              {content.contact.ctaWhatsApp}
            </a>
            <a
              href={`mailto:${links.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-white text-black px-4 py-2.5 text-sm font-medium transition hover:opacity-90"
            >
              <Mail size={15} />
              {content.contact.ctaEmail}
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm text-zinc-200 transition hover:border-white/50 hover:text-white"
            >
              <ArrowUpRight size={15} />
              {content.contact.ctaLinkedIn}
            </a>
            <a
              href={links.github}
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

      <a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer nofollow"
        aria-label={content.contact.ctaWhatsApp}
        title={content.contact.ctaWhatsApp}
        className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-900/40 transition hover:scale-105 hover:bg-emerald-400"
      >
        <MessageCircle size={22} />
      </a>

      <footer className="border-t border-white/10 px-5 py-6 text-center text-sm text-zinc-500 md:px-8">
        <p className="inline-flex items-center gap-2">
          <Languages size={14} /> {content.footer}
        </p>
      </footer>
    </div>
  );
}
