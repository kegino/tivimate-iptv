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
      title: `Planos e Preços | ${SITE.brandName}`,
      description: `Planos ${SITE.brandName}: mensal R$35, trimestral R$100, semestral R$170 e anual R$300. ${SITE.tagline}`,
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
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading as="h1"
          eyebrow={SITE.plansEyebrow}
          title={<>Escolha o plano ideal <span className="text-primary">para seu uso</span></>}
          description={SITE.plansDescription}
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SITE.plans.map((p) => <PlanCard key={p.id} plan={p} />)}
        </div>

        <div className="mt-14 rounded-xl border border-white/10 bg-card p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold">Prefere testar antes de escolher?</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">Peça 4 horas grátis pelo WhatsApp e avalie na sua tela antes de pagar.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row shrink-0">
            <WhatsAppButton keyword={`Teste ${SITE.brandName}`} label="Fazer Teste Grátis" variant="whatsapp" />
            <WhatsAppButton keyword={`Planos ${SITE.brandName}`} label="Falar no WhatsApp" variant="secondary" />
          </div>
        </div>
      </section>
    </div>
  );
}
