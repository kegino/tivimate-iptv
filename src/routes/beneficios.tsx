import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { FeatureIcon } from "@/components/IconBadge";
import { SITE } from "@/content/site";

export const Route = createFileRoute("/beneficios")({
  head: () =>
    pageMeta({
      title: `Recursos e Benefícios | ${SITE.brandName}`,
      description: `Veja os recursos de ${SITE.brandName}: ${SITE.benefitsDescription}`,
      path: "/beneficios",
    }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading as="h1"
          eyebrow={SITE.benefitsEyebrow}
          title={
            <>
              {SITE.benefitsTitleStart}{" "}
              <span className="text-primary">{SITE.benefitsTitleHighlight}</span>
            </>
          }
          description={SITE.benefitsDescription}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SITE.benefits.map(({ icon, title, desc }) => (
            <article key={title} className="rounded-xl border border-white/10 bg-card/70 p-6">
              <div className="flex items-center gap-2.5 text-primary">
                <FeatureIcon name={icon} className="size-5" />
                <h2 className="font-display text-lg font-semibold text-foreground">{title}</h2>
              </div>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-xl border border-white/10 bg-card p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold">Teste antes de assinar</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">Sem cadastro de cartão. A liberação é feita pelo WhatsApp em minutos.</p>
          </div>
          <WhatsAppButton keyword={SITE.whatsappDefaultKeyword} label="Solicitar Teste Grátis" variant="whatsapp" size="lg" />
        </div>
      </section>
    </div>
  );
}
