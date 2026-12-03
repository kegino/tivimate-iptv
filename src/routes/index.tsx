import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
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
          name: `${SITE.brandName} IPTV`,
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
          name: `Artigos recentes de ${SITE.brandName}`,
          itemListElement: POSTS.slice(0, 6).map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: SITE.homeTitle,
          description: SITE.homeDescription,
          url: `${SITE_URL}/`,
          inLanguage: "pt-BR",
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["h1", "#geo-summary", "#geo-specs"],
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: `Como ativar ${SITE.brandName}`,
          description: SITE.homeDescription,
          step: SITE.steps.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.title,
            text: s.desc,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function BenefitsSection() {
  const isSplit = SITE.layoutVariant === "split";
  return (
    <section className="py-16 sm:py-20 border-t border-white/8">
      <div className="container-page">
        <SectionHeading
          eyebrow={SITE.benefitsEyebrow}
          title={
            <>
              {SITE.benefitsTitleStart}{" "}
              <span className="text-primary">{SITE.benefitsTitleHighlight}</span>
            </>
          }
          description={SITE.benefitsDescription}
        />
        <div
          className={cn(
            "mt-10 grid gap-6",
            isSplit ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3",
          )}
        >
          {SITE.benefits.map(({ icon, title, desc }) => (
            <article
              key={title}
              className="border-t border-white/12 pt-5"
            >
              <div className="flex items-center gap-2.5 text-primary">
                <FeatureIcon name={icon} className="size-4.5 shrink-0" />
                <h3 className="font-display text-base font-semibold text-foreground">{title}</h3>
              </div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function NicheSection() {
  return (
    <section className="py-16 sm:py-20 border-t border-white/8 bg-card/25">
      <div className="container-page">
        <SectionHeading
          eyebrow={SITE.nicheEyebrow}
          title={SITE.nicheTitle}
          description={SITE.nicheDescription}
        />
        <div className="mt-10 overflow-hidden rounded-xl border border-white/10 bg-card/80">
          <div className="grid divide-y divide-white/8 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
            {SITE.nicheCards.map((card) => (
              <div key={card.label} className="p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {card.label}
                </p>
                <p className="mt-1.5 font-display text-xl font-bold text-primary">{card.value}</p>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
        {SITE.extraPages.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2.5">
            {SITE.extraPages.map((ep) => (
              <a
                key={ep.slug}
                href={`/${ep.slug}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-card px-3.5 py-2 text-xs font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors"
              >
                {ep.label} <ArrowRight className="size-3.5 text-primary" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function PlansSection() {
  return (
    <section id="planos" className="py-16 sm:py-20 border-t border-white/8">
      <div className="container-page">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow={SITE.plansEyebrow}
            title={SITE.plansTitle}
            description={SITE.plansDescription}
          />
          <Link
            to="/planos"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline shrink-0"
          >
            Comparar planos <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SITE.plans.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StepsSection() {
  return (
    <section className="py-16 sm:py-20 border-t border-white/8">
      <div className="container-page">
        <SectionHeading eyebrow={SITE.stepsEyebrow} title={SITE.stepsTitle} />
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {SITE.steps.map((s) => (
            <li key={s.n} className="rounded-xl border border-white/10 bg-card/70 p-6">
              <span className="inline-flex size-8 items-center justify-center rounded-md bg-primary/15 font-display text-sm font-bold text-primary">
                {s.n}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function BlogSection() {
  return (
    <section className="py-16 sm:py-20 border-t border-white/8">
      <div className="container-page">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <SectionHeading
            eyebrow="Blog"
            title="Guias e tutoriais"
            description={`Artigos práticos de ${SITE.brandName} para configurar seus aparelhos e evitar travamentos.`}
          />
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline shrink-0"
          >
            Ver todos os {POSTS.length} artigos <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {POSTS.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group overflow-hidden rounded-xl border border-white/10 bg-card/70 flex flex-col transition-colors hover:border-primary/40"
            >
              <div className="aspect-[16/10] overflow-hidden bg-secondary">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  loading="lazy"
                  decoding="async"
                  width={1280}
                  height={800}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-medium text-primary">{post.category}</span>
                <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-foreground group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-1">
                  {post.description}
                </p>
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
  );
}

function CtaSection() {
  return (
    <section className="py-12 sm:py-16 border-t border-white/8">
      <div className="container-page">
        <div className="rounded-xl border border-white/10 bg-card p-8 sm:p-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              {SITE.ctaTitleStart} <span className="text-primary">{SITE.ctaTitleHighlight}</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted-foreground">{SITE.ctaDescription}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row shrink-0">
            <WhatsAppButton keyword={SITE.whatsappDefaultKeyword} label={SITE.ctaPrimaryLabel} variant="whatsapp" size="lg" />
            <WhatsAppButton keyword={`Assinatura ${SITE.brandName}`} label={SITE.ctaSecondaryLabel} variant="secondary" size="lg" />
          </div>
        </div>
      </div>
    </section>
  );
}

function GeoSummarySection() {
  return (
    <section id="geo-specs" className="py-14 sm:py-16 border-t border-white/8 bg-card/20">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div id="geo-summary" className="lg:col-span-5">
            <SectionHeading
              eyebrow="Ficha técnica"
              title={<>Resumo objetivo de <span className="text-primary">{SITE.brandName}</span></>}
            />
            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {SITE.homeDescription}
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Catálogo</dt>
                <dd className="mt-1 font-semibold text-foreground">35.000+ canais e VOD</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Conexões</dt>
                <dd className="mt-1 font-semibold text-foreground">2 telas simultâneas</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Qualidade e codec</dt>
                <dd className="mt-1 font-semibold text-foreground">4K, Full HD, HD e H265</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Internet mínima</dt>
                <dd className="mt-1 font-semibold text-foreground">15 Mbps (FHD) / 25 Mbps (4K)</dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-7 overflow-x-auto rounded-xl border border-white/10 bg-card/70">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Comparativo oficial de planos {SITE.brandName}</caption>
              <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-semibold">Plano</th>
                  <th className="px-4 py-3 font-semibold">Duração</th>
                  <th className="px-4 py-3 font-semibold">Valor Total</th>
                  <th className="px-4 py-3 font-semibold">Telas</th>
                  <th className="px-4 py-3 font-semibold">Observação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {SITE.plans.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-semibold text-foreground">{p.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{p.period}</td>
                    <td className="px-4 py-3 font-semibold text-primary">{p.price}</td>
                    <td className="px-4 py-3 text-muted-foreground">2 simultâneas</td>
                    <td className="px-4 py-3 text-muted-foreground">{p.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="py-16 sm:py-20 border-t border-white/8">
      <div className="container-page">
        <SectionHeading eyebrow="Dúvidas" title={SITE.homeFaqTitle} />
        <div className="mt-10 max-w-3xl">
          <FaqAccordion items={SITE.homeFaq} />
          <p className="mt-6 text-sm text-muted-foreground">
            Mais respostas na página de{" "}
            <Link to="/faq" className="text-primary hover:underline">perguntas frequentes</Link> ou pelo{" "}
            <Link to="/contato" className="text-primary hover:underline">atendimento</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}

function Index() {
  if (SITE.layoutVariant === "spotlight") {
    return (
      <>
        <Hero />
        <PlansSection />
        <NicheSection />
        <BenefitsSection />
        <BlogSection />
        <StepsSection />
        <GeoSummarySection />
        <FaqSection />
        <CtaSection />
      </>
    );
  }

  if (SITE.layoutVariant === "split") {
    return (
      <>
        <Hero />
        <NicheSection />
        <PlansSection />
        <BenefitsSection />
        <StepsSection />
        <BlogSection />
        <GeoSummarySection />
        <FaqSection />
        <CtaSection />
      </>
    );
  }

  return (
    <>
      <Hero />
      <BenefitsSection />
      <PlansSection />
      <NicheSection />
      <StepsSection />
      <BlogSection />
      <GeoSummarySection />
      <CtaSection />
      <FaqSection />
    </>
  );
}
