"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

type Props = { links: { href: string; label: string }[] };

/** Menu das seções para telas pequenas; a partir de md os links ficam direto no header. */
export const MobileMenu = ({ links }: Props) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="menu-secoes"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        className="flex size-9 cursor-pointer items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-surface hover:text-ink"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>
      {open && (
        <ul
          id="menu-secoes"
          className="absolute inset-x-0 top-14 border-b border-line/60 bg-page px-5 pb-4 pt-1 text-[17px] shadow-[0_24px_40px_rgba(0,0,0,0.12)]"
        >
          {links.map((link) => (
            <li key={link.href} className="border-b border-line/50 last:border-b-0">
              <Link href={link.href} onClick={() => setOpen(false)} className="block py-3.5 text-ink">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
