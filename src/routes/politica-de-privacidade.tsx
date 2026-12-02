import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_FORMATTED } from "@/lib/whatsapp";
import { SITE } from "@/content/site";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () =>
    pageMeta({
      title: `Política de Privacidade — ${SITE.brandName}`,
      description: `Política de Privacidade de ${SITE.brandName}: tratamento de dados pessoais conforme a LGPD.`,
      path: "/politica-de-privacidade",
    }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-14">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]} />
      </div>
      <article className="container-page pb-20 prose-content mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">Política de Privacidade</h1>
        <p className="mt-4 text-sm text-muted-foreground">Última atualização: dezembro de 2026</p>

        <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">1. Informações que coletamos</h2>
            <p className="mt-2">Coletamos apenas os dados indispensáveis para liberar o acesso e atender você: nome, contato no WhatsApp e confirmação de pagamento — dados de cartão nunca são armazenados em nossos servidores.</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">2. Uso das informações</h2>
            <p className="mt-2">Seus dados são utilizados exclusivamente para ativação do teste, assinatura, renovação e suporte técnico de {SITE.brandName}. Não vendemos nem compartilhamos contatos com terceiros.</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">3. Cookies e métricas</h2>
            <p className="mt-2">Empregamos cookies estritamente necessários para funcionamento técnico da navegação e estatísticas agregadas de acesso.</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">4. Seus direitos (LGPD)</h2>
            <p className="mt-2">Você pode solicitar acesso, correção ou exclusão dos seus dados a qualquer momento diretamente pelo atendimento no WhatsApp.</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">5. Contato</h2>
            <p className="mt-2">Dúvidas sobre privacidade podem ser enviadas para nossa equipe pelo WhatsApp {WHATSAPP_FORMATTED}.</p>
          </section>
        </div>
      </article>
    </div>
  );
}
