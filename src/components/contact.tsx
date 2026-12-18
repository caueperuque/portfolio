import { site } from "@/data/site";
import { WhatsAppLink } from "./whatsapp-link";

export const Contact = () => (
  <footer id="contato" className="bg-surface">
    <div className="mx-auto max-w-[1080px] px-5 py-24 text-center sm:px-8 sm:py-32">
      <h2 className="display mx-auto max-w-[18ch] text-[clamp(2rem,5.5vw,3.75rem)]">
        Tem um projeto em mente? Me conta.
      </h2>
      <p className="mx-auto mt-5 max-w-[44ch] text-[17px] leading-relaxed text-ink-soft sm:text-[19px]">
        Respondo rápido e te ajudo a definir o escopo antes de falar em prazo e valor.
      </p>
      <WhatsAppLink className="mt-9" />
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-8 text-[15px] text-ink-soft">
        {/* No celular o e-mail fica numa linha e LinkedIn e GitHub juntos na de baixo. */}
        <li className="max-sm:basis-full">
          <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center transition-colors hover:text-ink">
            {site.email}
          </a>
        </li>
        <li>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center transition-colors hover:text-ink">
            LinkedIn
          </a>
        </li>
        <li>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center transition-colors hover:text-ink">
            GitHub
          </a>
        </li>
      </ul>
      <p className="mt-14 text-[13px] text-ink-soft">
        {site.fullName}, {site.city}
      </p>
    </div>
  </footer>
);
