import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE } from "@/content/site";

export const Route = createFileRoute("/teste")({
  head: () =>
    pageMeta({
      title: `Teste Grátis — ${SITE.brandName}`,
      description: SITE.testeDescription,
      path: "/teste",
    }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-24">
      <div className="container-page py-14">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>
      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow={SITE.testeEyebrow}
              title={<>{SITE.testeTitleStart} <span className="gradient-text">{SITE.testeTitleHighlight}</span></>}
              description={SITE.testeDescription}
              center={false}
            />
            <ul className="mt-8 space-y-3">
              {SITE.testeIncludes.map((i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton keyword={SITE.whatsappDefaultKeyword} label="Solicitar Teste Grátis" variant="whatsapp" size="lg" />
              <WhatsAppButton keyword={`Assinatura ${SITE.brandName}`} label="Assinar Agora" variant="primary" size="lg" />
            </div>
          </div>

          <aside className="glass-card rounded-3xl p-8 sm:p-10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/10" aria-hidden="true" />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Como funciona o teste</p>
              <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">3 passos e você já está assistindo</h2>
              <ol className="mt-6 space-y-4 text-sm text-muted-foreground">
                {SITE.testeSteps.map((step, idx) => (
                  <li key={idx}>
                    <strong className="text-foreground">{idx + 1}.</strong> {step}
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
