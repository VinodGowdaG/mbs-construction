import { permanentRedirect } from "next/navigation";
import { featuredProjects } from "@/data/projectData";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectDetailsPage({
  params,
}: Props) {
  const { slug } = await params;

  const project = featuredProjects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    permanentRedirect("/projects");
  }

  permanentRedirect(`/projects#${project.slug}`);
}