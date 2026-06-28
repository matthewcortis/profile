import { ProjectCard } from "@/components";
import { getServerLanguage } from "@/utils/serverLanguage";
import { getPosts } from "@/utils/utils";
import { Column } from "@once-ui-system/core";

const projectLabels = {
  vi: {
    caseStudy: "Đọc chi tiết",
  },
  en: {
    caseStudy: "Read case study",
  },
};

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
  showCaseStudy?: boolean;
}

export async function Projects({ range, exclude, showCaseStudy = true }: ProjectsProps) {
  const language = await getServerLanguage();
  const labels = projectLabels[language];
  let allProjects = getPosts(["src", "app", "work", "projects"], language);

  // Exclude by slug (exact match)
  if (exclude && exclude.length > 0) {
    allProjects = allProjects.filter((post) => !exclude.includes(post.slug));
  }

  const sortedProjects = allProjects.sort((a, b) => {
    return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
  });

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <Column fillWidth gap="xl" marginBottom="40" paddingX="l">
      {displayedProjects.map((post, index) => (
        <ProjectCard
          priority={index < 2}
          key={post.slug}
          href={`/work/${post.slug}`}
          images={post.metadata.images}
          title={post.metadata.title}
          description={post.metadata.summary}
          content={post.content}
          avatars={post.metadata.team?.map((member) => ({ src: member.avatar })) || []}
          link={post.metadata.link || ""}
          linkLabel={post.metadata.linkLabel || undefined}
          githubLink={post.metadata.githubLink || ""}
          githubLabel={post.metadata.githubLabel || undefined}
          caseStudyLabel={labels.caseStudy}
          showCaseStudy={showCaseStudy}
        />
      ))}
    </Column>
  );
}
