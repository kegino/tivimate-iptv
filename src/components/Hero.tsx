import { Check, ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { SITE } from "@/content/site";

export function Hero() {
  if (SITE.layoutVariant === "split") {
    return (
      <section className="relative isolate border-b border-white/8 pt-20">
        <div className="container-page py-12 sm:py-16 lg:py-20 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              {SITE.heroBadge}
            </p>

            <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
              {SITE.heroTitleStart}{" "}
              <span className="text-primary">{SITE.heroTitleHighlight}</span>{" "}
              {SITE.heroTitleEnd}
            </h1>

            <p className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg leading-relaxed">
              {SITE.heroLead}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton keyword={SITE.whatsappDefaultKeyword} label={SITE.heroPrimaryCta} variant="whatsapp" size="lg" />
              <WhatsAppButton keyword={`Assinatura ${SITE.brandName}`} label={SITE.heroSecondaryCta} variant="secondary" size="lg" />
            </div>

            <dl className="mt-9 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
              {SITE.heroSpecs.map((spec) => (
                <div key={spec.label}>
                  <dt className="text-xs text-muted-foreground">{spec.label}</dt>
                  <dd className="mt-0.5 font-display text-lg font-bold text-foreground">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-card">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={heroBg}
                  alt={SITE.heroAlt}
                  width={1600}
                  height={900}
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5 border-t border-white/8">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Incluído no teste e nos planos</p>
                <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                  {SITE.planFeatures.slice(0, 4).map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (SITE.layoutVariant === "spotlight") {
    return (
      <section className="relative isolate overflow-hidden border-b border-white/8 pt-20">
        <img
          src={heroBg}
          alt={SITE.heroAlt}
          width={1600}
          height={900}
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/90 to-background/65" aria-hidden="true" />

        <div className="container-page py-14 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              {SITE.heroBadge}
            </p>

            <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {SITE.heroTitleStart}{" "}
              <span className="text-primary">{SITE.heroTitleHighlight}</span>{" "}
              {SITE.heroTitleEnd}
            </h1>

            <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg leading-relaxed">
              {SITE.heroLead}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton keyword={SITE.whatsappDefaultKeyword} label={SITE.heroPrimaryCta} variant="whatsapp" size="lg" />
              <a
                href="#planos"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-base font-semibold text-foreground hover:bg-white/10 transition-colors"
              >
                Ver planos e valores <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {SITE.heroSpecs.map((spec) => (
              <div key={spec.label} className="bg-card/95 p-5">
                <p className="text-xs font-medium text-muted-foreground">{spec.label}</p>
                <p className="mt-1 font-display text-xl font-bold text-foreground">{spec.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{spec.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // "centered" — grounded dark banner without glowing pills or star spam
  return (
    <section className="relative isolate overflow-hidden border-b border-white/8 pt-20">
      <img
        src={heroBg}
        alt={SITE.heroAlt}
        width={1600}
        height={900}
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 via-background/80 to-background" aria-hidden="true" />

      <div className="container-page py-16 sm:py-24 text-center">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            {SITE.heroBadge}
          </p>

          <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {SITE.heroTitleStart}{" "}
            <span className="text-primary">{SITE.heroTitleHighlight}</span>{" "}
            {SITE.heroTitleEnd}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg leading-relaxed">
            {SITE.heroLead}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton keyword={SITE.whatsappDefaultKeyword} label={SITE.heroPrimaryCta} variant="whatsapp" size="lg" />
            <WhatsAppButton keyword={`Assinatura ${SITE.brandName}`} label={SITE.heroSecondaryCta} variant="secondary" size="lg" />
          </div>

          <p className="mt-6 text-xs text-muted-foreground">
            Atendimento diário pelo WhatsApp · 2 telas simultâneas · Sem fidelidade
          </p>
        </div>
      </div>
    </section>
  );
}
