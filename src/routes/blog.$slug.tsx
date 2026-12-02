import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock, ArrowLeft, CheckCircle2, List } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getPost, POSTS } from "@/content/posts";
import { SITE } from "@/content/site";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [{ title: `Artigo não encontrado — ${SITE.brandName}` }, { name: "robots", content: "noindex" }],
      };
    }
    const path = `/blog/${params.slug}`;
    return {
      ...pageMeta({
        title: loaderData.seoTitle || `${loaderData.title} — Blog ${SITE.brandName}`,
        description: loaderData.description,
        path,
        image: loaderData.image,
        ogType: "article",
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: loaderData.title,
            description: loaderData.description,
            image: loaderData.image.startsWith("http") ? loaderData.image : `${SITE_URL}${loaderData.image}`,
            datePublished: loaderData.date,
            dateModified: loaderData.date,
            author: { "@type": "Organization", name: loaderData.author, url: SITE_URL },
            publisher: {
              "@type": "Organization",
              name: SITE.brandName,
              logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon-512.png` },
            },
            mainEntityOfPage: `${SITE_URL}${path}`,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
              { "@type": "ListItem", position: 3, name: loaderData.title, item: `${SITE_URL}${path}` },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: loaderData.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  component: PostPage,
  notFoundComponent: PostNotFound,
});

function PostNotFound() {
  return (
    <div className="pt-24 container-page py-20 text-center">
      <h1 className="font-display text-4xl font-bold">Artigo não encontrado</h1>
      <p className="mt-3 text-muted-foreground">Continue explorando o blog de {SITE.brandName}.</p>
      <Link to="/blog" className="mt-6 inline-flex items-center gap-2 text-primary hover:underline">
        <ArrowLeft className="size-4" /> Voltar ao blog
      </Link>
    </div>
  );
}

function PostPage() {
  const post = Route.useLoaderData();
  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb
          items={[
            { label: "Início", to: "/" },
            { label: "Blog", to: "/blog" },
            { label: post.title },
          ]}
        />
      </div>

      <header className="container-page">
        <div className="mx-auto max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">{post.category}</span>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{post.lead || post.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span>{post.author}</span><span aria-hidden="true">•</span>
            <span>{new Date(post.date).toLocaleDateString("pt-BR")}</span><span aria-hidden="true">•</span>
            <span className="flex items-center gap-1"><Clock className="size-3.5" aria-hidden="true" /> {post.readTime}</span>
          </div>
        </div>
      </header>

      <figure className="container-page mt-10">
        <div className="mx-auto max-w-4xl aspect-[16/9] overflow-hidden rounded-2xl border border-white/10">
          <img
            src={post.image}
            alt={post.imageAlt}
            width={1600}
            height={900}
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

      <div className="container-page mt-10 pb-16">
        {post.sections.length > 1 && (
          <nav aria-label="Índice do artigo" className="mx-auto max-w-3xl glass-card rounded-2xl p-6 mb-10">
            <p className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-primary">
              <List className="size-4" aria-hidden="true" /> Neste artigo
            </p>
            <ol className="mt-3 grid gap-2 sm:grid-cols-2 text-sm text-muted-foreground">
              {post.sections.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`} className="hover:text-primary transition-colors">
                    {sec.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="mx-auto max-w-3xl space-y-10">
          {post.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">{sec.heading}</h2>
              <div className="mt-4 space-y-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
                {sec.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              {sec.bullets.length > 0 && (
                <ul className="mt-5 space-y-2.5 rounded-2xl bg-white/[0.03] border border-white/10 p-5 text-base text-muted-foreground">
                  {sec.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-3xl glass-card rounded-2xl p-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/10" aria-hidden="true" />
          <div className="relative">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Pronto para testar {SITE.brandName}?</h2>
            <p className="mt-2 text-muted-foreground">Teste grátis sem cartão, ativação em minutos pelo WhatsApp.</p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <WhatsAppButton keyword={`Teste ${SITE.brandName} via ${post.slug}`} label="Fazer Teste Grátis" variant="whatsapp" />
              <WhatsAppButton keyword={`Assinatura ${SITE.brandName} via ${post.slug}`} label="Assinar Agora" variant="primary" />
            </div>
          </div>
        </div>

        {post.faq.length > 0 && (
          <div className="mx-auto mt-14 max-w-3xl">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Perguntas frequentes sobre este tema</h2>
            <div className="mt-6"><FaqAccordion items={post.faq} /></div>
          </div>
        )}

        <div className="mx-auto mt-14 max-w-5xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Continue lendo</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group glass-card rounded-2xl overflow-hidden transition-all hover:-translate-y-1"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={p.image} alt={p.imageAlt} loading="lazy" decoding="async" width={800} height={500} className="h-full w-full object-cover group-hover:scale-105 transition-transform" />
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">{p.category}</span>
                  <h3 className="mt-1 font-display font-semibold group-hover:text-primary transition-colors">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
