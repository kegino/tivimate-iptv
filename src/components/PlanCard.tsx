import { Check, Star } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { SITE } from "@/content/site";
import type { PlanItem } from "@/content/types";
import { cn } from "@/lib/utils";

export function PlanCard({ plan }: { plan: PlanItem }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl p-6 sm:p-7 border transition-all duration-300 hover:-translate-y-1",
        plan.featured
          ? "bg-gradient-to-b from-primary/15 via-card to-card border-primary/40 shadow-glow"
          : "glass-card border-white/10 hover:border-white/20",
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-glow">
          <Star className="size-3 fill-current" aria-hidden="true" /> {plan.badge}
        </span>
      )}
      <header className="text-center">
        <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
        <div className="mt-4 flex items-baseline justify-center gap-1">
          <span className="text-5xl font-bold tracking-tight text-foreground">{plan.price}</span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{plan.period}</p>
        {plan.note && <p className="mt-1 text-xs font-medium text-primary">{plan.note}</p>}
      </header>

      <ul className="mt-6 space-y-2.5 text-sm flex-1">
        {SITE.planFeatures.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="text-muted-foreground">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2">
        <WhatsAppButton
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={plan.featured ? "primary" : "whatsapp"}
        />
        <WhatsAppButton
          keyword={`Teste ${plan.name} ${SITE.brandName}`}
          label="Fazer Teste Grátis"
          variant="ghost"
          size="sm"
        />
      </div>
    </article>
  );
}
