"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  getCaseStudyBySlug,
  portfolioContent,
  type Locale,
} from "@/data/portfolio-content";

type Props = {
  slug: string;
};

export function CaseStudyPage({ slug }: Props) {
  const [locale] = useState<Locale>(() => {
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
  const labels = portfolioContent[locale];
  const study = useMemo(() => getCaseStudyBySlug(locale, slug), [locale, slug]);
  const isPt = locale === "pt";

  if (!study) {
    return (
      <main className="mx-auto min-h-screen w-full max-w-4xl px-5 py-24 text-zinc-100 md:px-8">
        <p className="text-zinc-300">{isPt ? "Estudo não encontrado." : "Case study not found."}</p>
        <Link
          href={`/?lang=${locale}`}
          className="mt-4 inline-flex items-center gap-2 text-blue-300 hover:text-blue-200"
        >
          <ArrowLeft size={16} />
          {isPt ? "Voltar ao portfólio" : "Back to portfolio"}
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-5 py-20 text-zinc-100 md:px-8">
      <Link
        href={`/?lang=${locale}`}
        className="inline-flex items-center gap-2 text-sm text-zinc-300 transition hover:text-white"
      >
        <ArrowLeft size={16} />
        {isPt ? "Voltar ao portfólio" : "Back to portfolio"}
      </Link>

      <header className="mt-8 rounded-3xl bg-[#111520] p-8">
        <p className="text-xs uppercase tracking-wide text-zinc-400">Case Study</p>
        <h1 className="mt-2 text-3xl font-semibold md:text-4xl">{study.title}</h1>
        <p className="mt-4 text-zinc-300">{study.summary}</p>
      </header>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl bg-[#121722] p-5">
          <h2 className="font-semibold">{isPt ? "Contexto" : "Context"}</h2>
          <p className="mt-2 text-sm text-zinc-300">{study.context}</p>
        </article>
        <article className="rounded-2xl bg-[#121722] p-5">
          <h2 className="font-semibold">{isPt ? "Problema" : "Problem"}</h2>
          <p className="mt-2 text-sm text-zinc-300">{study.problem}</p>
        </article>
        <article className="rounded-2xl bg-[#121722] p-5">
          <h2 className="font-semibold">{isPt ? "Desafio técnico" : "Technical challenge"}</h2>
          <p className="mt-2 text-sm text-zinc-300">{study.challenge}</p>
        </article>
        <article className="rounded-2xl bg-[#121722] p-5">
          <h2 className="font-semibold">{isPt ? "Minha contribuição" : "My contribution"}</h2>
          <p className="mt-2 text-sm text-zinc-300">{study.contribution}</p>
        </article>
      </section>

      <section className="mt-6 rounded-2xl bg-[#121722] p-5">
        <h2 className="font-semibold">{isPt ? "Solução implementada" : "Implemented solution"}</h2>
        <p className="mt-2 text-sm text-zinc-300">{study.solution}</p>
      </section>

      <section className="mt-6 grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl bg-[#121722] p-5">
          <h2 className="font-semibold">{isPt ? "Decisões técnicas" : "Technical decisions"}</h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-300">
            {study.technicalDecisions.map((decision) => (
              <li key={decision}>• {decision}</li>
            ))}
          </ul>
        </article>
        <article className="rounded-2xl bg-[#121722] p-5">
          <h2 className="font-semibold">{isPt ? "Aprendizados" : "Learnings"}</h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-300">
            {study.learnings.map((learning) => (
              <li key={learning}>• {learning}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="mt-6 rounded-2xl bg-[#121722] p-5">
        <h2 className="font-semibold">{isPt ? "Tecnologias" : "Technologies"}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {study.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/10 px-3 py-1 text-sm text-zinc-300"
            >
              {technology}
            </span>
          ))}
        </div>
      </section>

      <p className="mt-8 text-xs text-zinc-500">{labels.caseStudies.confidentiality}</p>

      <Link
        href={`/?lang=${locale}#projects`}
        className="mt-5 inline-flex items-center gap-1 text-sm text-blue-300 transition hover:text-blue-200"
      >
        {isPt ? "Ver outros projetos" : "View other projects"}
        <ArrowUpRight size={14} />
      </Link>
    </main>
  );
}
