import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact } from "@/components/contact";
import { CoverImage } from "@/components/cover-image";
import { getProject, projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => projects.map((project) => ({ slug: project.slug }));

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, images: [project.cover] },
  };
};

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <main>
        <article>
          <header className="mx-auto max-w-[1080px] px-5 pb-12 pt-16 text-center sm:px-8 sm:pb-16 sm:pt-24">
            <p className="text-[15px] font-medium text-ink-soft sm:text-[17px]">
              {project.kind}, {project.origin.toLowerCase()}
            </p>
            <h1 className="display mx-auto mt-3 max-w-[18ch] text-[clamp(2.25rem,6.4vw,4.5rem)]">{project.title}</h1>
            <p className="mx-auto mt-6 max-w-[50ch] text-[19px] leading-relaxed text-ink-soft sm:text-[21px]">
              {project.summary}
            </p>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full bg-accent px-7 py-3.5 text-[17px] font-medium text-accent-ink transition-opacity hover:opacity-85"
            >
              {project.urlLabel}
            </a>
          </header>

          <div className="mx-auto max-w-[1080px] px-3 sm:px-8">
            <div className="rounded-[28px] bg-surface p-3 sm:p-10">
              <CoverImage
                project={project}
                priority
                sizes="(min-width: 1080px) 936px, 94vw"
                className="w-full rounded-xl border border-line/70 dark:brightness-[0.88]"
              />
            </div>
          </div>

          <div className="mx-auto grid max-w-[1080px] gap-12 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-[1fr_1.5fr] md:gap-16">
            <div>
              <h2 className="display text-[clamp(1.75rem,3.4vw,2.5rem)]">O objetivo</h2>
              <p className="mt-4 max-w-[40ch] text-[17px] leading-relaxed text-ink-soft sm:text-[19px]">{project.goal}</p>
            </div>
            <div>
              <h2 className="display text-[clamp(1.75rem,3.4vw,2.5rem)]">O que foi feito</h2>
              <ul className="mt-4 divide-y divide-line/70 border-y border-line/70">
                {project.delivered.map((item) => (
                  <li key={item} className="max-w-[60ch] py-4 text-[17px] leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
              {project.stack && (
                <>
                  <h2 className="mt-12 text-[21px] font-semibold tracking-tight">Tecnologias</h2>
                  <p className="mt-2 max-w-[52ch] text-[17px] leading-relaxed text-ink-soft">{project.stack.join(", ")}</p>
                </>
              )}
            </div>
          </div>

          {project.gallery && (
            <div className="mx-auto grid max-w-[1080px] gap-3 px-3 pb-24 sm:gap-5 sm:px-8 sm:pb-32">
              {project.gallery.map((image) => (
                <div key={image.src} className="rounded-[28px] bg-surface p-3 sm:p-10">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={1440}
                    height={810}
                    sizes="(min-width: 1080px) 936px, 94vw"
                    className="w-full rounded-xl border border-line/70 dark:brightness-[0.88]"
                  />
                </div>
              ))}
            </div>
          )}
        </article>

        <nav aria-label="Outros projetos" className="border-t border-line/70">
          <div className="mx-auto flex max-w-[1080px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-10 sm:px-8">
            <Link href="/#projetos" className="inline-flex min-h-11 items-center text-[17px] font-medium text-accent underline-offset-4 hover:underline">
              Todos os projetos
            </Link>
            <Link href={`/projetos/${next.slug}`} className="py-2.5 text-right text-[17px] text-ink-soft transition-colors hover:text-ink">
              Próximo: <span className="font-medium text-ink">{next.title}</span>
            </Link>
          </div>
        </nav>
      </main>
      <Contact />
    </>
  );
}
