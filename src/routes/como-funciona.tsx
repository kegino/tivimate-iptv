import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE } from "@/content/site";

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({
      title: `Como Funciona | ${SITE.brandName}`,
      description: `Passo a passo completo para ativar e usar ${SITE.brandName} em poucos minutos, com suporte pelo WhatsApp.`,
      path: "/como-funciona",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: `Como ativar ${SITE.brandName}`,
          step: SITE.fullSteps.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.title,
            text: s.desc,
          })),
        }),
      },
    ],
  }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading as="h1"
          eyebrow={SITE.stepsEyebrow}
          title={<>Ativação <span className="text-primary">simples e rápida</span></>}
          description={`Veja os 6 passos para configurar e assistir em ${SITE.brandName}.`}
        />
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SITE.fullSteps.map((s) => (
            <li key={s.n} className="rounded-xl border border-white/10 bg-card/70 p-6">
              <span className="inline-flex size-8 items-center justify-center rounded-md bg-primary/15 font-display text-sm font-bold text-primary">
                {s.n}
              </span>
              <h2 className="mt-4 font-display text-lg font-semibold">{s.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <WhatsAppButton keyword={SITE.whatsappDefaultKeyword} label="Solicitar Teste Grátis" variant="whatsapp" size="lg" />
        </div>
      </section>
    </div>
  );
}
