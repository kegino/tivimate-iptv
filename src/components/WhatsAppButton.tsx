import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { SITE } from "@/content/site";
import { cn } from "@/lib/utils";

interface Props {
  keyword?: string;
  label: string;
  variant?: "primary" | "secondary" | "whatsapp" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
  href?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  primary: "bg-primary text-primary-foreground hover:opacity-90",
  secondary: "bg-secondary text-secondary-foreground border border-white/12 hover:bg-secondary/80",
  whatsapp: "bg-whatsapp text-whatsapp-foreground hover:opacity-90",
  ghost: "text-muted-foreground hover:text-foreground hover:bg-white/5",
};

const sizes = {
  sm: "px-3.5 py-2 text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-6 py-3 text-base",
};

export function WhatsAppButton({
  keyword = SITE.whatsappDefaultKeyword,
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
  href,
}: Props) {
  return (
    <a
      href={href ?? whatsappUrl(keyword)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} via WhatsApp`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-4.5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
