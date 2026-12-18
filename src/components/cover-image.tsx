import Image, { getImageProps } from "next/image";
import type { Project } from "@/data/projects";

type Props = {
  project: Pick<Project, "cover" | "coverAlt" | "coverMobile">;
  sizes: string;
  priority?: boolean;
  className?: string;
};

// Os prints de capa têm 1440 × 810; a versão de celular, quando existe, é um recorte mais alto.
const COVER = { width: 1440, height: 810 };
const COVER_MOBILE = { width: 726, height: 738 };

/**
 * Capa do projeto. No celular (abaixo de 768 px) usa `coverMobile`, quando o projeto tiver:
 * o print de desktop reduzido a ~330 px de largura fica ilegível.
 */
export const CoverImage = ({ project, sizes, priority = false, className = "" }: Props) => {
  if (!project.coverMobile) {
    return (
      <Image
        src={project.cover}
        alt={project.coverAlt}
        {...COVER}
        priority={priority}
        sizes={sizes}
        className={className}
      />
    );
  }

  const common = { alt: project.coverAlt, priority, sizes };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, ...COVER, src: project.cover });
  const {
    props: { srcSet: mobile, ...img },
  } = getImageProps({ ...common, ...COVER_MOBILE, src: project.coverMobile });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop} width={COVER.width} height={COVER.height} />
      <source media="(max-width: 767px)" srcSet={mobile} width={COVER_MOBILE.width} height={COVER_MOBILE.height} />
      {/* props vêm de getImageProps (direção de arte), como na documentação do next/image */}
      <img {...img} alt={project.coverAlt} className={className} />
    </picture>
  );
};
