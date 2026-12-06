import article from "./smvbasen-article.json";

export const smvbasen = {
  slug: "smvbasen-content-automation",
  project: "SMVBasen Content Automation",
  cover: "/images/work/smvbasen-workflow.png",
  role: "AI Workflow Automation",
  title: article.title,
  description: "An n8n workflow that turns editorial briefs into newsletter drafts, social posts, and SEO articles, with review built into the handoff.",
  published: "2026-12-06T18:56:38+05:00",
  headings: [
    { id: "explore-the-workflow", title: "Explore the workflow" },
    ...article.sections.map(({ id, title }) => ({ id, title })),
  ],
};
