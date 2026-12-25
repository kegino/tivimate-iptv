import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_FORMATTED, WHATSAPP_PHONE } from "@/lib/whatsapp";
import { SITE } from "@/content/site";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({
      title: `Contato | ${SITE.brandName}`,
      description: `Fale com o atendimento ${SITE.brandName} no WhatsApp para teste grátis, planos, renovação e suporte técnico.`,
      path: "/contato",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: SITE.brandName,
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading as="h1"
          eyebrow="Atendimento"
          title={<>Fale com a equipe <span className="text-primary">{SITE.brandName}</span></>}
          description="Atendimento direto pelo WhatsApp todos os dias. Escolha o assunto abaixo para iniciar."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { icon: MessageCircle, t: "Assinatura e Teste", d: "Peça seu teste grátis de 4 horas ou contrate um plano pelo WhatsApp.", k: SITE.whatsappDefaultKeyword },
            { icon: Clock, t: "Renovação", d: "Renove sua assinatura sem perder seus favoritos e configurações.", k: `Renovação ${SITE.brandName}` },
            { icon: Shield, t: "Suporte Técnico", d: "Ajuda para instalar o player, configurar Xtream Codes ou ajustar sua conexão.", k: `Suporte ${SITE.brandName}` },
          ].map(({ icon: Icon, t, d, k }) => (
            <article key={t} className="rounded-xl border border-white/10 bg-card/70 p-6 flex flex-col">
              <div className="flex items-center gap-2.5 text-primary">
                <Icon className="size-5" aria-hidden="true" />
                <h2 className="font-display text-lg font-semibold text-foreground">{t}</h2>
              </div>
              <p className="mt-2.5 text-sm text-muted-foreground flex-1 leading-relaxed">{d}</p>
              <div className="mt-5"><WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" /></div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-white/10 bg-card p-6 text-sm text-muted-foreground">
          WhatsApp oficial de atendimento: <strong className="text-foreground">{WHATSAPP_FORMATTED}</strong>
        </div>
      </section>
    </div>
  );
}
