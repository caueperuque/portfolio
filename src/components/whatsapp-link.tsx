import { FaWhatsapp } from "react-icons/fa";
import { site } from "@/data/site";

type Props = { variant?: "icon" | "button"; className?: string };

/** Link para a conversa no WhatsApp: só o ícone (header) ou botão com texto (chamadas da página). */
export const WhatsAppLink = ({ variant = "button", className = "" }: Props) =>
  variant === "icon" ? (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chamar no WhatsApp"
      title="Chamar no WhatsApp"
      className={`group/wa flex size-11 items-center justify-center rounded-full ${className}`}
    >
      {/* Área de toque de 44 px; o círculo visível continua com 36 px. */}
      <span className="flex size-9 items-center justify-center rounded-full bg-accent text-accent-ink transition-opacity group-hover/wa:opacity-85">
        <FaWhatsapp aria-hidden className="size-5" />
      </span>
    </a>
  ) : (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-[17px] font-medium text-accent-ink transition-opacity hover:opacity-85 ${className}`}
    >
      <FaWhatsapp aria-hidden className="size-5" />
      Chamar no WhatsApp
    </a>
  );
