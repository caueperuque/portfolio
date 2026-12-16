import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

type Props = { project: Project; featured?: boolean; priority?: boolean };

export const ProjectTile = ({ project, featured = false, priority = false }: Props) => (
  <Link
    href={`/projetos/${project.slug}`}
    className={`group flex flex-col overflow-hidden rounded-[28px] bg-surface ${featured ? "md:col-span-2" : ""}`}
  >
    <div className={`px-7 pt-9 text-center sm:px-10 ${featured ? "sm:pt-14" : "sm:pt-11"}`}>
      <p className="text-[13px] font-medium text-ink-soft">
        {project.kind}, {project.origin.toLowerCase()}
      </p>
      <h3
        className={`display mx-auto mt-2 max-w-[22ch] text-ink ${featured ? "text-[clamp(1.75rem,4vw,3rem)]" : "text-[clamp(1.5rem,2.6vw,2rem)]"}`}
      >
        {project.title}
      </h3>
      <p className="mx-auto mt-3 max-w-[46ch] text-[15px] leading-relaxed text-ink-soft sm:text-[17px]">
        {project.summary}
      </p>
      <p className="mt-4 text-[15px] font-medium text-accent underline-offset-4 group-hover:underline">
        Ver o projeto
      </p>
    </div>
    <div className={`mt-auto px-5 pt-9 sm:px-10 ${featured ? "md:px-20" : ""}`}>
      <Image
        src={project.cover}
        alt={project.coverAlt}
        width={1436}
        height={808}
        priority={priority}
        sizes={featured ? "(min-width: 1080px) 880px, 92vw" : "(min-width: 768px) 440px, 92vw"}
        className="w-full rounded-t-xl border border-b-0 border-line/70 shadow-[0_-8px_40px_rgba(0,0,0,0.08)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
      />
    </div>
  </Link>
);
