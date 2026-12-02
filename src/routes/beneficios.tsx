import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { FeatureIcon } from "@/components/IconBadge";
import { SITE } from "@/content/site";

export const Route = createFileRoute("/beneficios")({
  head: () =>
    pageMeta({
      title: `Benefícios — ${SITE.brandName}`,
      description: `Veja por que escolher ${SITE.brandName}: ${SITE.benefitsDescription}`,
      path: "/beneficios",
    }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-14">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow={SITE.benefitsEyebrow}
          title={<>{SITE.benefitsTitleStart} <span className="gradient-text">{SITE.benefitsTitleHighlight}</span></>}
          description={SITE.benefitsDescription}
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SITE.benefits.map(({ icon, title, desc }) => (
            <article key={title} className="glass-card rounded-2xl p-6 hover:-translate-y-1 transition-all hover:border-primary/30">
              <div className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                <FeatureIcon name={icon} className="size-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold">{title}</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 glass-card rounded-2xl p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" aria-hidden="true" />
          <div className="relative">
            <Sparkles className="mx-auto size-8 text-accent" aria-hidden="true" />
            <h2 className="mt-4 font-display text-3xl font-bold">Teste a qualidade de {SITE.brandName} na prática</h2>
            <p className="mt-3 text-muted-foreground">Sem cadastro de cartão — peça seu acesso de teste pelo WhatsApp em minutos.</p>
            <div className="mt-6">
              <WhatsAppButton keyword={SITE.whatsappDefaultKeyword} label="Solicitar Teste Grátis" variant="whatsapp" size="lg" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
