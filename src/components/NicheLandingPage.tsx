import { Link } from "@tanstack/react-router";
import { Check, ArrowRight } from "lucide-react";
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
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: page.label }]} />
      </div>

      <section className="container-page pb-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">{SITE.brandName}</p>
          <h1 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-5xl">{page.title}</h1>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">{page.lead}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton keyword={page.keyword} label="Solicitar Teste Grátis" variant="whatsapp" size="lg" />
            <WhatsAppButton keyword={`Planos ${SITE.brandName}`} label="Ver Planos no WhatsApp" variant="secondary" size="lg" />
          </div>
        </div>

        <div className="mt-12 max-w-3xl space-y-8">
          {page.blocks.map((block) => (
            <section key={block.heading} className="border-t border-white/10 pt-6">
              <h2 className="font-display text-2xl font-bold text-foreground">{block.heading}</h2>
              <div className="mt-3 space-y-3 text-muted-foreground leading-relaxed">
                {block.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {block.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {block.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </section>

      <section className="container-page py-14 border-t border-white/8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Planos disponíveis</h2>
          <p className="mt-2 text-muted-foreground">Escolha o ciclo ideal depois de validar seu teste grátis.</p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SITE.plans.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>
      </section>

      {page.faq.length > 0 && (
        <section className="container-page py-14 border-t border-white/8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Dúvidas frequentes</h2>
            <div className="mt-6">
              <FaqAccordion items={page.faq} />
            </div>
          </div>
        </section>
      )}

      <section className="container-page py-14 border-t border-white/8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-bold">Artigos relacionados</h2>
          <Link to="/blog" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
            Ver todos <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {POSTS.slice(0, 3).map((post) => (
            <Link key={post.slug} to="/blog/$slug" params={{ slug: post.slug }} className="rounded-xl border border-white/10 bg-card/70 p-5 hover:border-primary/40 transition-colors">
              <span className="text-xs font-medium text-primary">{post.category}</span>
              <h3 className="mt-1.5 font-display text-base font-bold">{post.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{post.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
