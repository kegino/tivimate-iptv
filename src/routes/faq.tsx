import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE } from "@/content/site";

const ALL_FAQ = [...SITE.homeFaq, ...SITE.extraFaq];

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta({
      title: `Perguntas Frequentes (FAQ) | ${SITE.brandName}`,
      description: `Tire suas dúvidas sobre ${SITE.brandName}: dispositivos compatíveis, 4K, Pix, teste grátis, renovação e suporte.`,
      path: "/faq",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: ALL_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "FAQ" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading as="h1"
          eyebrow={`FAQ ${SITE.brandName}`}
          title={<>Perguntas <span className="text-primary">frequentes</span></>}
          description={`Respostas diretas sobre instalação, planos, pagamento e suporte em ${SITE.brandName}.`}
        />
        <div className="mt-10 max-w-3xl">
          <FaqAccordion items={ALL_FAQ} />
        </div>
        <div className="mt-10">
          <WhatsAppButton keyword={`Dúvidas ${SITE.brandName}`} label="Tirar dúvida no WhatsApp" variant="whatsapp" size="lg" />
        </div>
      </section>
    </div>
  );
}
