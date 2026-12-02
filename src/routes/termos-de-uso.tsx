import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SITE } from "@/content/site";

export const Route = createFileRoute("/termos-de-uso")({
  head: () =>
    pageMeta({
      title: `Termos de Uso — ${SITE.brandName}`,
      description: `Termos de Uso de ${SITE.brandName}: condições do teste grátis, planos, renovação e suporte.`,
      path: "/termos-de-uso",
    }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-14">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>
      <article className="container-page pb-20 mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">Termos de Uso</h1>
        <p className="mt-4 text-sm text-muted-foreground">Última atualização: dezembro de 2026</p>

        <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">1. Aceitação</h2>
            <p className="mt-2">Ao solicitar um teste ou contratar qualquer plano em {SITE.brandName}, você concorda com estes Termos de Uso e com a Política de Privacidade do site.</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">2. Descrição do serviço</h2>
            <p className="mt-2">O serviço consiste no fornecimento de acesso compatível com players IPTV durante o período de teste ou durante a vigência do plano contratado.</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">3. Uso responsável</h2>
            <p className="mt-2">As credenciais são pessoais e intransferíveis, respeitando o limite de telas do plano e a legislação vigente aplicável ao usuário.</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">4. Teste, pagamento e renovação</h2>
            <p className="mt-2">O teste grátis expira automaticamente sem gerar cobrança. A assinatura paga é liberada após confirmação do pagamento e não possui renovação automática obrigatória.</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">5. Suporte</h2>
            <p className="mt-2">O suporte técnico é oferecido pelo WhatsApp oficial todos os dias para auxiliar na configuração e manutenção do acesso.</p>
          </section>
        </div>
      </article>
    </div>
  );
}
