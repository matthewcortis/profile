import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  DEFAULT_LANGUAGE,
  getLocalizedField,
  selectLocalizedContent,
} from "@/utils/language";
import type { SiteLanguage } from "@/utils/language";

type Team = {
  name: string;
  nameEn?: string;
  role: string;
  avatar: string;
  linkedIn?: string;
};

type Metadata = {
  title: string;
  subtitle?: string;
  publishedAt: string;
  summary: string;
  image?: string;
  images: string[];
  tag?: string;
  team: Team[];
  link?: string;
  linkLabel?: string;
  githubLink?: string;
  githubLabel?: string;
};

import { notFound } from "next/navigation";

function getMDXFiles(dir: string) {
  if (!fs.existsSync(dir)) {
    notFound();
  }

  return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

function readMDXFile(filePath: string, language: SiteLanguage) {
  if (!fs.existsSync(filePath)) {
    notFound();
  }

  const rawContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(rawContent);
  const team = Array.isArray(data.team)
    ? data.team.map((member) => {
        const teamMember = member as Record<string, unknown>;

        return {
          ...teamMember,
          name: getLocalizedField(teamMember, "name", language),
        };
      })
    : [];

  const metadata: Metadata = {
    title: getLocalizedField(data, "title", language),
    subtitle: data.subtitle || "",
    publishedAt: data.publishedAt,
    summary: getLocalizedField(data, "summary", language),
    image: data.image || "",
    images: data.images || [],
    tag: data.tag || [],
    team: team as Team[],
    link: data.link || "",
    linkLabel: getLocalizedField(data, "linkLabel", language),
    githubLink: data.githubLink || "",
    githubLabel: getLocalizedField(data, "githubLabel", language),
  };

  return { metadata, content: selectLocalizedContent(content, language) };
}

function getMDXData(dir: string, language: SiteLanguage) {
  const mdxFiles = getMDXFiles(dir);
  return mdxFiles.map((file) => {
    const { metadata, content } = readMDXFile(path.join(dir, file), language);
    const slug = path.basename(file, path.extname(file));

    return {
      metadata,
      slug,
      content,
    };
  });
}

export function getPosts(
  customPath = ["", "", "", ""],
  language: SiteLanguage = DEFAULT_LANGUAGE,
) {
  const postsDir = path.join(process.cwd(), ...customPath);
  return getMDXData(postsDir, language);
}
