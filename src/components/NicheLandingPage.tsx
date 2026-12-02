import { Link } from "@tanstack/react-router";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Breadcrumb } from "./Breadcrumb";
import { FaqAccordion } from "./FaqAccordion";
import { WhatsAppButton } from "./WhatsAppButton";
import { PlanCard } from "./PlanCard";
import { SITE } from "@/content/site";
import { POSTS } from "@/content/posts";
import type { ExtraPageData } from "@/content/types";

export function NicheLandingPage({ page }: { page: ExtraPageData }) {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: page.label }]} />
      </div>

      <section className="container-page pb-16">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{SITE.brandName}</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">{page.title}</h1>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{page.lead}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton keyword={page.keyword} label="Solicitar Teste Grátis" variant="whatsapp" size="lg" />
            <WhatsAppButton keyword={`Planos ${SITE.brandName}`} label="Ver Planos no WhatsApp" variant="primary" size="lg" />
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-4xl space-y-6">
          {page.blocks.map((block) => (
            <section key={block.heading} className="glass-card rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold">{block.heading}</h2>
              <div className="mt-4 space-y-3 text-muted-foreground leading-relaxed">
                {block.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {block.bullets.length > 0 && (
                <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
                  {block.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </section>

      <section className="container-page py-14 border-t border-white/5">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold">Planos disponíveis</h2>
          <p className="mt-3 text-muted-foreground">Escolha o ciclo ideal após validar seu teste grátis.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SITE.plans.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>
      </section>

      {page.faq.length > 0 && (
        <section className="container-page py-14 border-t border-white/5">
          <h2 className="text-center font-display text-3xl font-bold">Dúvidas frequentes</h2>
          <div className="mt-8">
            <FaqAccordion items={page.faq} />
          </div>
        </section>
      )}

      <section className="container-page py-14 border-t border-white/5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-bold">Artigos relacionados no Blog</h2>
          <Link to="/blog" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
            Ver todos <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {POSTS.slice(0, 3).map((post) => (
            <Link key={post.slug} to="/blog/$slug" params={{ slug: post.slug }} className="glass-card rounded-2xl p-5 hover:border-primary/30 transition-all">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">{post.category}</span>
              <h3 className="mt-2 font-display text-lg font-bold">{post.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{post.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
