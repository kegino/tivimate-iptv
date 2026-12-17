import { Check } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { SITE } from "@/content/site";
import type { PlanItem } from "@/content/types";
import { cn } from "@/lib/utils";

export function PlanCard({ plan }: { plan: PlanItem }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-xl p-6 border transition-colors",
        plan.featured
          ? "bg-card border-primary/60 ring-1 ring-primary/25"
          : "bg-card/80 border-white/10 hover:border-white/20",
      )}
    >
      <header className="flex items-start justify-between gap-2 pb-5 border-b border-white/8">
        <div>
          <h3 className="font-display text-lg font-bold text-foreground">{plan.name}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{plan.period}</p>
        </div>
        {plan.badge && (
          <span className="rounded-md bg-primary/15 px-2.5 py-1 text-[11px] font-semibold text-primary">
            {plan.badge}
          </span>
        )}
      </header>

      <div className="pt-5">
        <div className="flex items-baseline gap-1.5">
          <span className="font-display text-4xl font-bold tracking-tight text-foreground">{plan.price}</span>
        </div>
        {plan.note && <p className="mt-1 text-xs text-muted-foreground">{plan.note}</p>}
      </div>

      <ul className="mt-5 space-y-2 text-sm flex-1">
        {SITE.planFeatures.slice(0, 7).map((f) => (
          <li key={f} className="flex items-start gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="text-muted-foreground">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-2">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar plano"
          variant={plan.featured ? "primary" : "secondary"}
        />
        <WhatsAppButton
          keyword={`Teste ${plan.name} ${SITE.brandName}`}
          label="Pedir teste grátis"
          variant="ghost"
          size="sm"
        />
      </div>
    </article>
  );
}
