import { CodeXml } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";
import { WhatsAppLink } from "./whatsapp-link";

const links = [
  { href: "/#projetos", label: "Projetos" },
  { href: "/#servicos", label: "O que faço" },
  { href: "/#trajetoria", label: "Trajetória" },
  { href: "/#contato", label: "Contato" },
];

export const SiteHeader = () => (
  <header className="bar sticky top-0 z-50 border-b border-line/60">
    <nav
      aria-label="Principal"
      className="relative mx-auto flex h-14 max-w-[1080px] items-center justify-between gap-3 px-4 sm:px-8"
    >
      <Link href="/" className="flex min-h-11 items-center gap-2 text-[15px] font-semibold tracking-tight text-ink">
        <CodeXml aria-hidden className="size-5 text-accent" />
        {site.name}
      </Link>
      <div className="-mr-1.5 flex items-center sm:gap-1">
        <ul className="hidden items-center gap-6 pr-3 text-[13px] text-ink-soft md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="transition-colors hover:text-ink">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <ThemeToggle />
        <WhatsAppLink variant="icon" />
        <MobileMenu links={links} />
      </div>
    </nav>
  </header>
);
