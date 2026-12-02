import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, ArrowRight, Clock } from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { FeatureIcon } from "@/components/IconBadge";
import { SITE } from "@/content/site";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: SITE.homeTitle,
      description: SITE.homeDescription,
      path: "/",
      image: "/og-image.webp",
    }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: `${SITE.brandName} — IPTV Premium`,
          category: "Streaming IPTV",
          brand: { "@type": "Brand", name: SITE.brandName },
          description: SITE.homeDescription,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: SITE.reviewCount,
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "280",
            offerCount: SITE.plans.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: SITE.plans.map((p) => ({
              "@type": "Offer",
              name: `${SITE.brandName} ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: SITE.homeFaq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Artigos recentes — ${SITE.brandName}`,
          itemListElement: POSTS.slice(0, 6).map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const isBento = SITE.layoutVariant === "spotlight";
  const isSplit = SITE.layoutVariant === "split";

  return (
    <>
      <Hero />

      {/* Benefits */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow={SITE.benefitsEyebrow}
            title={<>{SITE.benefitsTitleStart} <span className="gradient-text">{SITE.benefitsTitleHighlight}</span></>}
            description={SITE.benefitsDescription}
            center={!isSplit}
          />
          <div className={cn("mt-14 grid gap-5", isSplit ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3")}>
            {SITE.benefits.map(({ icon, title, desc }, idx) => (
              <article
                key={title}
                className={cn(
                  "glass-card rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-primary/30",
                  isBento && idx < 2 && "lg:col-span-1 sm:col-span-2 bg-gradient-to-br from-primary/10 via-card to-card border-primary/20",
                )}
              >
                <div className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                  <FeatureIcon name={icon} className="size-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Niche Highlight */}
      <section className="py-16 sm:py-24 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow={SITE.nicheEyebrow}
            title={SITE.nicheTitle}
            description={SITE.nicheDescription}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SITE.nicheCards.map((card) => (
              <div key={card.label} className="glass-card rounded-2xl p-6 border border-white/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">{card.label}</p>
                <p className="mt-2 font-display text-2xl font-bold text-foreground">{card.value}</p>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{card.detail}</p>
              </div>
            ))}
          </div>
          {SITE.extraPages.length > 0 && (
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {SITE.extraPages.map((ep) => (
                <a
                  key={ep.slug}
                  href={`/${ep.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors"
                >
                  {ep.label} <ArrowRight className="size-3.5 text-primary" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Plans */}
      <section id="planos" className="py-20 sm:py-24 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow={SITE.plansEyebrow}
            title={SITE.plansTitle}
            description={SITE.plansDescription}
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SITE.plans.map((p) => <PlanCard key={p.id} plan={p} />)}
          </div>
          <div className="mt-10 text-center">
            <Link to="/planos" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              Ver detalhes completos dos planos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-24 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow={SITE.stepsEyebrow}
            title={SITE.stepsTitle}
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {SITE.steps.map((s) => (
              <div key={s.n} className="relative glass-card rounded-2xl p-7">
                <span className="font-display text-4xl font-bold gradient-text">{s.n}</span>
                <h3 className="mt-3 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="py-20 sm:py-24 border-t border-white/5">
        <div className="container-page">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <SectionHeading
              eyebrow="Blog &amp; Guias"
              title="Tutoriais e guias atualizados"
              description={`Conteúdo especializado de ${SITE.brandName} para configurar e aproveitar melhor sua TV e seus aparelhos.`}
              center={false}
            />
            <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline shrink-0">
              Ver todos os {POSTS.length} artigos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group glass-card rounded-2xl overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:border-primary/30"
              >
                <div className="aspect-[16/10] overflow-hidden bg-secondary">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    loading="lazy"
                    decoding="async"
                    width={1600}
                    height={1000}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">{post.category}</span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-1">{post.description}</p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="size-3.5" aria-hidden="true" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 border-t border-white/5">
        <div className="container-page">
          <div className="glass-card rounded-3xl overflow-hidden relative p-10 sm:p-16 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10" aria-hidden="true" />
            <div className="relative">
              <Sparkles className="mx-auto size-8 text-accent" aria-hidden="true" />
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-5xl">
                {SITE.ctaTitleStart} <span className="gradient-text">{SITE.ctaTitleHighlight}</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                {SITE.ctaDescription}
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <WhatsAppButton keyword={SITE.whatsappDefaultKeyword} label={SITE.ctaPrimaryLabel} variant="whatsapp" size="lg" />
                <WhatsAppButton keyword={`Assinatura ${SITE.brandName}`} label={SITE.ctaSecondaryLabel} variant="primary" size="lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow="Perguntas frequentes"
            title={SITE.homeFaqTitle}
          />
          <div className="mt-14">
            <FaqAccordion items={SITE.homeFaq} />
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Não encontrou sua dúvida?{" "}
              <Link to="/faq" className="text-primary hover:underline">Veja todas as perguntas</Link> ou{" "}
              <Link to="/contato" className="text-primary hover:underline">fale conosco</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
