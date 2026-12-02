import { CheckCircle2, Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { SITE } from "@/content/site";

export function Hero() {
  if (SITE.layoutVariant === "split") {
    return (
      <section className="relative isolate overflow-hidden pt-20">
        <img
          src={heroBg}
          alt={SITE.heroAlt}
          width={1920}
          height={1080}
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/85 via-background/75 to-background" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/70 to-transparent" aria-hidden="true" />

        <div className="container-page relative py-16 sm:py-24 lg:py-28 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-md">
              <span className="size-2 rounded-full bg-whatsapp animate-pulse" aria-hidden="true" />
              {SITE.heroBadge}
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              {SITE.heroTitleStart} <span className="gradient-text">{SITE.heroTitleHighlight}</span>{" "}
              <span className="block text-foreground">{SITE.heroTitleEnd}</span>
            </h1>

            <p className="mt-5 max-w-2xl text-lg text-muted-foreground sm:text-xl leading-relaxed">
              {SITE.heroLead}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <WhatsAppButton keyword={SITE.whatsappDefaultKeyword} label={SITE.heroPrimaryCta} variant="whatsapp" size="lg" />
              <WhatsAppButton keyword={`Assinatura ${SITE.brandName}`} label={SITE.heroSecondaryCta} variant="primary" size="lg" />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1" aria-label="Avaliação 4,9 de 5 estrelas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-gold text-gold" aria-hidden="true" />
                ))}
                <span className="ml-1.5 font-semibold text-foreground">4,9/5</span>
              </div>
              <span aria-hidden="true">•</span>
              <span>Mais de <strong className="text-foreground">{SITE.ratingCount}</strong> clientes ativos</span>
            </div>
          </div>

          <aside className="lg:col-span-5 glass-card rounded-3xl p-7 sm:p-8 border border-white/10 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Resumo da Assinatura</p>
            <h2 className="mt-2 font-display text-2xl font-bold">Pronto em poucos minutos</h2>
            <dl className="mt-6 grid grid-cols-2 gap-4">
              {SITE.heroSpecs.map((spec) => (
                <div key={spec.label} className="rounded-xl bg-white/5 p-3.5 border border-white/5">
                  <dt className="text-xs text-muted-foreground">{spec.label}</dt>
                  <dd className="mt-1 font-display text-lg font-bold text-foreground">{spec.value}</dd>
                  <p className="mt-0.5 text-xs text-muted-foreground">{spec.detail}</p>
                </div>
              ))}
            </dl>
            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              {SITE.planFeatures.slice(0, 4).map((feat) => (
                <li key={feat} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 shrink-0 text-whatsapp" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    );
  }

  if (SITE.layoutVariant === "spotlight") {
    return (
      <section className="relative isolate overflow-hidden pt-20">
        <img
          src={heroBg}
          alt={SITE.heroAlt}
          width={1920}
          height={1080}
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 via-background/70 to-background" aria-hidden="true" />

        <div className="container-page relative py-16 sm:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary backdrop-blur-md">
              <span className="size-2 rounded-full bg-whatsapp animate-pulse" aria-hidden="true" />
              {SITE.heroBadge}
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              {SITE.heroTitleStart} <span className="gradient-text">{SITE.heroTitleHighlight}</span>
              <span className="block text-foreground">{SITE.heroTitleEnd}</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              {SITE.heroLead}
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              <WhatsAppButton keyword={SITE.whatsappDefaultKeyword} label={SITE.heroPrimaryCta} variant="whatsapp" size="lg" />
              <WhatsAppButton keyword={`Assinatura ${SITE.brandName}`} label={SITE.heroSecondaryCta} variant="primary" size="lg" />
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SITE.heroSpecs.map((spec) => (
              <div key={spec.label} className="glass-card rounded-2xl p-5 text-center border border-white/10">
                <p className="text-xs font-medium uppercase tracking-wider text-primary">{spec.label}</p>
                <p className="mt-1 font-display text-2xl font-bold text-foreground">{spec.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{spec.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Default "centered" (Lotus signature layout)
  return (
    <section className="relative isolate overflow-hidden pt-16">
      <img
        src={heroBg}
        alt={SITE.heroAlt}
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 via-background/60 to-background" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/65 via-transparent to-background/65" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-black/20" aria-hidden="true" />

      <div className="container-page relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-20 text-center sm:py-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-md">
          <span className="size-2 rounded-full bg-whatsapp animate-pulse" aria-hidden="true" />
          {SITE.heroBadge}
        </div>

        <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          {SITE.heroTitleStart} <span className="gradient-text">{SITE.heroTitleHighlight}</span>
          <span className="block text-foreground">{SITE.heroTitleEnd}</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          {SITE.heroLead}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <WhatsAppButton keyword={SITE.whatsappDefaultKeyword} label={SITE.heroPrimaryCta} variant="whatsapp" size="lg" />
          <WhatsAppButton keyword={`Assinatura ${SITE.brandName}`} label={SITE.heroSecondaryCta} variant="primary" size="lg" />
        </div>

        <div className="mt-8 flex flex-col items-center gap-2">
          <div className="flex items-center gap-1" aria-label="Avaliação 4,9 de 5 estrelas">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-5 fill-gold text-gold" aria-hidden="true" />
            ))}
            <span className="ml-2 font-semibold text-foreground">4,9/5</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Mais de <strong className="text-foreground">{SITE.ratingCount} clientes</strong> satisfeitos usando {SITE.brandName}
          </p>
        </div>
      </div>
    </section>
  );
}
