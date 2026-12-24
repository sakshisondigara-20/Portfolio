import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { activeProfile } from "../../content";
import { getNextProject, getProject, projects } from "../projects";
import { SakshiStudy } from "../layouts/sakshi";
import { SharveshStudy } from "../layouts/sharvesh";

type WorkPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {
      title: `Project | ${activeProfile.name}`,
    };
  }

  return {
    title: `${project.title} | ${activeProfile.name}`,
    description: project.headline,
  };
}

export default async function WorkProjectPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  if (activeProfile.id === "sakshi") {
    return <SakshiStudy project={project} nextProject={nextProject} />;
  }

  return <SharveshStudy project={project} nextProject={nextProject} />;
}
