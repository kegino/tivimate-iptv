import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { SITE } from "@/content/site";

export const Route = createFileRoute("/teste")({
  head: () =>
    pageMeta({
      title: `Teste Grátis de 4 Horas | ${SITE.brandName}`,
      description: SITE.testeDescription,
      path: "/teste",
    }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>
      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading
              as="h1"
              eyebrow={SITE.testeEyebrow}
              title={<>{SITE.testeTitleStart} <span className="text-primary">{SITE.testeTitleHighlight}</span></>}
              description={SITE.testeDescription}
            />
            <ul className="mt-7 space-y-2.5">
              {SITE.testeIncludes.map((i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-muted-foreground">
                  <Check className="mt-1 size-4.5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton keyword={SITE.whatsappDefaultKeyword} label="Solicitar teste de 4 horas" variant="whatsapp" size="lg" />
              <WhatsAppButton href={CHECKOUT_URL} keyword={`Assinatura ${SITE.brandName}`} label="Assinar Agora" variant="secondary" size="lg" />
            </div>
          </div>

          <aside className="rounded-xl border border-white/10 bg-card p-7 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Passo a passo</p>
            <h2 className="mt-2 font-display text-2xl font-bold">Como liberar seu teste</h2>
            <ol className="mt-5 space-y-4 text-sm text-muted-foreground">
              {SITE.testeSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded bg-primary/15 text-xs font-bold text-primary">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </div>
  );
}
