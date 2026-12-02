import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { SITE } from "@/content/site";
import { POSTS } from "@/content/posts";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-white/10 bg-card/40">
      <div className="container-page py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 font-display text-lg font-bold">
            <img src="/logo.svg" alt="" width={32} height={32} loading="lazy" className="size-8" />
            <span>{SITE.brandName}</span>
          </div>
          <p className="mt-3 max-w-md text-sm text-muted-foreground leading-relaxed">
            {SITE.footerSummary}
          </p>
          <div className="mt-5">
            <WhatsAppButton keyword={SITE.whatsappDefaultKeyword} label="Falar no WhatsApp" size="sm" variant="whatsapp" />
          </div>
        </div>

        <div>
          <h2 className="font-display text-xs font-semibold tracking-wider text-foreground uppercase">Páginas</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/planos" className="hover:text-foreground">Planos e Preços</Link></li>
            <li><Link to="/beneficios" className="hover:text-foreground">Recursos</Link></li>
            <li><Link to="/como-funciona" className="hover:text-foreground">Como Funciona</Link></li>
            <li><Link to="/teste" className="hover:text-foreground">Teste Grátis 5h</Link></li>
            <li><Link to="/blog" className="hover:text-foreground">Blog</Link></li>
            <li><Link to="/faq" className="hover:text-foreground">Dúvidas (FAQ)</Link></li>
            {SITE.extraPages.map((ep) => (
              <li key={ep.slug}>
                <a href={`/${ep.slug}`} className="hover:text-foreground">{ep.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-semibold tracking-wider text-foreground uppercase">Guias &amp; Legal</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {POSTS.slice(0, 4).map((post) => (
              <li key={post.slug}>
                <Link to="/blog/$slug" params={{ slug: post.slug }} className="hover:text-foreground line-clamp-1">
                  {post.title}
                </Link>
              </li>
            ))}
            <li className="pt-2"><Link to="/contato" className="hover:text-foreground">Contato</Link></li>
            <li><Link to="/politica-de-privacidade" className="hover:text-foreground">Política de Privacidade</Link></li>
            <li><Link to="/termos-de-uso" className="hover:text-foreground">Termos de Uso</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="container-page py-6 flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE.legalNotice}</p>
          <p className="shrink-0">© {year} {SITE.brandName} · {SITE.domain}</p>
        </div>
      </div>
    </footer>
  );
}
