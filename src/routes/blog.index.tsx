import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Clock, Search } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { POSTS } from "@/content/posts";
import { SITE } from "@/content/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/blog/")({
  head: () =>
    pageMeta({
      title: `Blog ${SITE.brandName} — Guias, tutoriais e dicas`,
      description: `Blog ${SITE.brandName}: artigos, tutoriais e guias completos atualizados sobre configuração, estabilidade e planos.`,
      path: "/blog",
    }),
  component: BlogIndex,
});

function BlogIndex() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [query, setQuery] = useState<string>("");

  const categories = useMemo(() => {
    const set = new Set(POSTS.map((p) => p.category));
    return ["Todos", ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POSTS.filter((p) => {
      const catOk = selectedCategory === "Todos" || p.category === selectedCategory;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [selectedCategory, query]);

  return (
    <div className="pt-24">
      <div className="container-page py-14">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Blog" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow={`Blog ${SITE.brandName}`}
          title={<>Guias e tutoriais <span className="gradient-text">atualizados</span></>}
          description={`Conteúdo prático para instalar, configurar e tirar o máximo do seu acesso em ${SITE.brandName}.`}
        />

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors border",
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-white/5 text-muted-foreground border-white/10 hover:text-foreground",
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar artigo..."
              aria-label="Buscar artigo no blog"
              className="w-full rounded-xl border border-white/10 bg-white/5 py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group glass-card rounded-2xl overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:border-primary/30"
            >
              <div className="aspect-[16/10] overflow-hidden bg-secondary">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  loading="lazy"
                  decoding="async"
                  width={1600}
                  height={1000}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">{post.category}</span>
                <h2 className="mt-2 font-display text-lg font-bold leading-snug group-hover:text-primary transition-colors">{post.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-1">{post.description}</p>
                <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{new Date(post.date).toLocaleDateString("pt-BR")}</span>
                  <span aria-hidden="true">•</span>
                  <span className="flex items-center gap-1"><Clock className="size-3" aria-hidden="true" /> {post.readTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-muted-foreground">Nenhum artigo encontrado para essa busca.</p>
        )}
      </section>
    </div>
  );
}
