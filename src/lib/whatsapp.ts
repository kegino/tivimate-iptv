import { SITE } from "@/content/site";

export const WHATSAPP_PHONE = SITE.whatsappPhone;
export const WHATSAPP_FORMATTED = SITE.whatsappFormatted;

export function whatsappUrl(keyword: string = SITE.whatsappDefaultKeyword): string {
  const message = `Olá, Gostaria de falar sobre o ${keyword}`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}
