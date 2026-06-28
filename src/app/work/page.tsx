import { Column, Heading, Meta, Schema } from "@once-ui-system/core";
import { baseURL, about, person, work } from "@/resources";
import { Projects } from "@/components/work/Projects";
import { getServerLanguage } from "@/utils/serverLanguage";

const workPageContent = {
  vi: {
    title: `Dự án – ${person.name}`,
    description: `Các dự án thiết kế và phát triển bởi ${person.name}`,
  },
  en: {
    title: work.title,
    description: work.description,
  },
};

export async function generateMetadata() {
  const language = await getServerLanguage();
  const content = workPageContent[language];

  return Meta.generate({
    title: content.title,
    description: content.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(content.title)}`,
    path: work.path,
  });
}

export default async function Work() {
  const language = await getServerLanguage();
  const content = workPageContent[language];

  return (
    <Column maxWidth="m" paddingTop="24">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={work.path}
        title={content.title}
        description={content.description}
        image={`/api/og/generate?title=${encodeURIComponent(content.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Heading marginBottom="l" variant="heading-strong-xl" align="center">
        {content.title}
      </Heading>
      <Projects />
    </Column>
  );
}
