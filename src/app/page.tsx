import { Contact } from "@/components/contact";
import { ProjectTile } from "@/components/project-tile";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { projects } from "@/data/projects";
import { career, services, site } from "@/data/site";

export default function Home() {
  return (
    <>
      <main>
        <section className="mx-auto max-w-[1080px] px-5 pb-20 pt-20 text-center sm:px-8 sm:pb-28 sm:pt-32">
          <p className="text-[17px] font-medium text-ink-soft sm:text-[21px]">
            {site.name}, {site.role.toLowerCase()}
          </p>
          <h1 className="display mx-auto mt-4 max-w-[15ch] text-[clamp(2.75rem,8.4vw,6rem)]">
            Sites e sistemas web, do layout ao deploy.
          </h1>
          <p className="mx-auto mt-7 max-w-[52ch] text-[19px] leading-relaxed text-ink-soft sm:text-[21px]">
            Cinco anos construindo interfaces em React e Next.js. Hoje atendo pequenos negócios que
            precisam de um site que venda ou de um sistema que organize a rotina.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
            <WhatsAppLink />
            <a href="#projetos" className="inline-flex min-h-11 items-center text-[17px] font-medium text-accent underline-offset-4 hover:underline">
              Ver projetos
            </a>
          </div>
        </section>

        <section id="projetos" aria-labelledby="titulo-projetos" className="mx-auto max-w-[1080px] px-3 sm:px-8">
          <h2 id="titulo-projetos" className="sr-only">
            Projetos
          </h2>
          <div className="grid gap-3 sm:gap-5 md:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectTile key={project.slug} project={project} featured={index === 0 || index === projects.length - 1 || project.featured}
                priority={index === 0} />
            ))}
          </div>
        </section>

        <section id="servicos" aria-labelledby="titulo-servicos" className="mx-auto max-w-[1080px] px-5 py-24 sm:px-8 sm:py-36">
          <h2 id="titulo-servicos" className="display max-w-[16ch] text-[clamp(2rem,5.5vw,3.75rem)]">
            O que posso fazer pelo seu negócio.
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {services.map((service) => (
              <div key={service.title}>
                <h3 className="text-[21px] font-semibold tracking-tight">{service.title}</h3>
                <p className="mt-2 max-w-[36ch] text-[17px] leading-relaxed text-ink-soft">{service.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="trajetoria" aria-labelledby="titulo-trajetoria" className="border-t border-line/70">
          <div className="mx-auto grid max-w-[1080px] gap-10 px-5 py-24 sm:px-8 sm:py-32 md:grid-cols-[1fr_1.6fr] md:gap-16">
            <div>
              <h2 id="titulo-trajetoria" className="display text-[clamp(2rem,4.4vw,3rem)]">
                Trajetória.
              </h2>
              <p className="mt-5 max-w-[34ch] text-[17px] leading-relaxed text-ink-soft">
                Desenvolvedor desde 2021, sênior em frontend e com experiência em backend com NestJS
                e .NET. Moro em {site.city} e atendo de forma remota.
              </p>
            </div>
            <ol className="divide-y divide-line/70 border-y border-line/70">
              {career.map((item) => (
                <li key={item.title} className="grid gap-1 py-6 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
                  <p className="text-[15px] text-ink-soft">{item.period}</p>
                  <div>
                    <h3 className="text-[19px] font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-1.5 max-w-[52ch] text-[17px] leading-relaxed text-ink-soft">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Contact />
    </>
  );
}
