import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE } from "@/content/site";

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({
      title: `Como Funciona — ${SITE.brandName}`,
      description: `Aprenda passo a passo como ativar e usar ${SITE.brandName} em poucos minutos, com suporte humano pelo WhatsApp.`,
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
      <div className="container-page py-14">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow={SITE.stepsEyebrow}
          title={<>Ativação <span className="gradient-text">simples e rápida</span></>}
          description={`Veja o passo a passo completo para começar a assistir com ${SITE.brandName} hoje mesmo.`}
        />
        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SITE.fullSteps.map((s) => (
            <li key={s.n} className="glass-card rounded-2xl p-7">
              <span className="font-display text-4xl font-bold gradient-text">{s.n}</span>
              <h2 className="mt-3 font-display text-xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 text-center">
          <WhatsAppButton keyword={SITE.whatsappDefaultKeyword} label="Solicitar Teste Grátis" variant="whatsapp" size="lg" />
        </div>
      </section>
    </div>
  );
}
