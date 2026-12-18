import type { Metadata } from "next";
import Link from "next/link";
import { Contact } from "@/components/contact";

export const metadata: Metadata = {
  title: "Página não encontrada",
};

export default function NotFound() {
  return (
    <>
      <main className="mx-auto max-w-[1080px] px-5 pb-24 pt-20 text-center sm:px-8 sm:pb-32 sm:pt-32">
        <p className="text-[17px] font-medium text-ink-soft sm:text-[21px]">Erro 404</p>
        <h1 className="display mx-auto mt-4 max-w-[16ch] text-[clamp(2.25rem,6.4vw,4.5rem)]">
          Esta página não existe.
        </h1>
        <p className="mx-auto mt-6 max-w-[44ch] text-[17px] leading-relaxed text-ink-soft sm:text-[19px]">
          O endereço pode ter mudado ou ter sido digitado com algum erro. Os projetos continuam todos
          na página inicial.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
          <Link
            href="/#projetos"
            className="inline-flex rounded-full bg-accent px-7 py-3.5 text-[17px] font-medium text-accent-ink transition-opacity hover:opacity-85"
          >
            Ver os projetos
          </Link>
          <Link
            href="/"
            className="inline-flex py-3 text-[17px] font-medium text-accent underline-offset-4 hover:underline"
          >
            Ir para o início
          </Link>
        </div>
      </main>
      <Contact />
    </>
  );
}
