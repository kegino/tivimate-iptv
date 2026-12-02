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
      title: `Contato — ${SITE.brandName}`,
      description: `Fale com a equipe ${SITE.brandName} no WhatsApp para teste grátis, planos, renovação e suporte técnico todos os dias.`,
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
      <div className="container-page py-14">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Contato"
          title={<>Fale com a equipe <span className="gradient-text">{SITE.brandName}</span></>}
          description="Canal único de atendimento humano no WhatsApp, todos os dias. Escolha o assunto abaixo para iniciar seu atendimento."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            { icon: MessageCircle, t: "Assinatura e Teste", d: "Quer contratar ou experimentar antes? Peça seu teste grátis pelo WhatsApp.", k: SITE.whatsappDefaultKeyword },
            { icon: Clock, t: "Renovação", d: "Próximo do vencimento? Renove sem cair fora e mantenha seus favoritos.", k: `Renovação ${SITE.brandName}` },
            { icon: Shield, t: "Suporte Técnico", d: "Precisa configurar um app ou ajustar sua conexão? Ajudamos passo a passo.", k: `Suporte ${SITE.brandName}` },
          ].map(({ icon: Icon, t, d, k }) => (
            <article key={t} className="glass-card rounded-2xl p-7 flex flex-col">
              <div className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold">{t}</h2>
              <p className="mt-2 text-sm text-muted-foreground flex-1">{d}</p>
              <div className="mt-5"><WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" /></div>
            </article>
          ))}
        </div>

        <div className="mt-14 glass-card rounded-2xl p-10 text-center">
          <p className="text-sm text-muted-foreground">Atendimento humano · Todos os dias</p>
          <p className="mt-2 font-display text-2xl font-bold">WhatsApp: {WHATSAPP_FORMATTED}</p>
        </div>
      </section>
    </div>
  );
}
