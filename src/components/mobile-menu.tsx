"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Props = { links: { href: string; label: string }[] };

/** Menu das seções para telas pequenas; a partir de md os links ficam direto no header. */
export const MobileMenu = ({ links }: Props) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const close = () => setOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      // Esc tira o foco de dentro da lista; ele volta para quem abriu o menu.
      buttonRef.current?.focus();
    };
    // Tocar fora do menu fecha, como em qualquer menu suspenso.
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };
    // Rolar a página com o menu aberto o deixava flutuando sobre outra seção.
    const startY = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 24) close();
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="menu-secoes"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        className="flex size-11 cursor-pointer items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-surface hover:text-ink"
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
