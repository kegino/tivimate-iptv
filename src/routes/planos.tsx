import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE } from "@/content/site";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({
      title: `Planos ${SITE.brandName} — Mensal R$35 ao Anual R$280`,
      description: `Confira os planos ${SITE.brandName}: mensal R$35, trimestral R$90, semestral R$170 e anual R$280. ${SITE.tagline}`,
      path: "/planos",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: `Planos ${SITE.brandName}`,
          url: `${SITE_URL}/planos`,
          itemListElement: SITE.plans.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `${SITE.brandName} ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-14">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow={SITE.plansEyebrow}
          title={<>Escolha o plano ideal <span className="gradient-text">e comece hoje</span></>}
          description={SITE.plansDescription}
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SITE.plans.map((p) => <PlanCard key={p.id} plan={p} />)}
        </div>

        <div className="mt-16 glass-card rounded-2xl p-8 sm:p-10 text-center">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Quer testar antes de escolher seu plano?</h2>
          <p className="mt-3 text-muted-foreground">Chame no WhatsApp, peça seu teste grátis e valide a qualidade no seu aparelho antes de pagar.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton keyword={`Teste ${SITE.brandName}`} label="Fazer Teste Grátis" variant="whatsapp" />
            <WhatsAppButton keyword={`Planos ${SITE.brandName}`} label="Falar com atendente" variant="primary" />
          </div>
        </div>
      </section>
    </div>
  );
}
