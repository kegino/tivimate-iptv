import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock, ArrowLeft, Check, List } from "lucide-react";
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
        meta: [{ title: `Artigo não encontrado | ${SITE.brandName}` }, { name: "robots", content: "noindex" }],
      };
    }
    const path = `/blog/${params.slug}`;
    return {
      ...pageMeta({
        title: loaderData.seoTitle || `${loaderData.title} | Blog ${SITE.brandName}`,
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
            inLanguage: "pt-BR",
            articleSection: loaderData.category,
            keywords: [loaderData.category, SITE.brandName, "IPTV", "Streaming 4K"],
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
            speakable: {
              "@type": "SpeakableSpecification",
              cssSelector: ["h1", "#geo-tldr"],
            },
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
      <h1 className="font-display text-3xl font-bold">Artigo não encontrado</h1>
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
      <div className="container-page py-6">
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
          <h1 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{post.title}</h1>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">{post.lead || post.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-muted-foreground">
            <span>{post.author}</span><span aria-hidden="true">·</span>
            <span>{new Date(post.date).toLocaleDateString("pt-BR")}</span><span aria-hidden="true">·</span>
            <span className="flex items-center gap-1"><Clock className="size-3.5" aria-hidden="true" /> {post.readTime}</span>
          </div>
        </div>
      </header>

      <figure className="container-page mt-8">
        <div className="mx-auto max-w-3xl aspect-[16/10] overflow-hidden rounded-xl border border-white/10">
          <img
            src={post.image}
            alt={post.imageAlt}
            width={1280}
            height={800}
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

      <div className="container-page mt-8 pb-16">
        <aside id="geo-tldr" aria-label="Resumo rápido" className="mx-auto max-w-3xl rounded-xl border border-primary/25 bg-card/80 p-5 mb-8">
          <p className="font-display text-xs font-semibold uppercase tracking-wider text-primary">
            Resposta rápida
          </p>
          <p className="mt-2 text-sm sm:text-base text-foreground leading-relaxed">
            {post.description}
          </p>
          {post.faq[0] && (
            <p className="mt-3 border-t border-white/10 pt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <strong className="text-foreground">{post.faq[0].q}</strong> {post.faq[0].a}
            </p>
          )}
        </aside>

        {post.sections.length > 1 && (
          <nav aria-label="Índice do artigo" className="mx-auto max-w-3xl rounded-xl border border-white/10 bg-card/70 p-5 mb-10">
            <p className="flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-wider text-primary">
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

        <div className="mx-auto max-w-3xl space-y-9">
          {post.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-24">
              <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">{sec.heading}</h2>
              <div className="mt-3 space-y-4 text-base text-muted-foreground leading-relaxed">
                {sec.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              {sec.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 rounded-xl border border-white/10 bg-card/50 p-5 text-sm sm:text-base text-muted-foreground">
                  {sec.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-xl border border-white/10 bg-card p-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold">Quer testar {SITE.brandName} na prática?</h2>
            <p className="mt-1 text-sm text-muted-foreground">5 horas grátis, sem cartão, com liberação pelo WhatsApp.</p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row shrink-0">
            <WhatsAppButton keyword={`Teste ${SITE.brandName} via ${post.slug}`} label="Pedir Teste Grátis" variant="whatsapp" />
            <WhatsAppButton keyword={`Assinatura ${SITE.brandName} via ${post.slug}`} label="Ver Planos" variant="secondary" />
          </div>
        </div>

        {post.faq.length > 0 && (
          <div className="mx-auto mt-12 max-w-3xl">
            <h2 className="font-display text-xl font-bold sm:text-2xl">Perguntas frequentes</h2>
            <div className="mt-5"><FaqAccordion items={post.faq} /></div>
          </div>
        )}

        <div className="mx-auto mt-14 max-w-5xl border-t border-white/8 pt-10">
          <h2 className="font-display text-xl font-bold sm:text-2xl">Continue lendo</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group rounded-xl border border-white/10 bg-card/70 overflow-hidden transition-colors hover:border-primary/40"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={p.image} alt={p.imageAlt} loading="lazy" decoding="async" width={800} height={500} className="h-full w-full object-cover" />
                </div>
                <div className="p-4">
                  <span className="text-xs font-medium text-primary">{p.category}</span>
                  <h3 className="mt-1 font-display text-sm sm:text-base font-semibold group-hover:text-primary transition-colors">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
