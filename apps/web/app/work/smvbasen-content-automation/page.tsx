import { Fragment } from "react";
import article from "@/content/smvbasen-article.json";
import type { Metadata } from "next";
import { PublishedCaseStudy } from "@/components/work/PublishedCaseStudy";
import { WorkflowViewer } from "@/components/work/workflow/WorkflowViewer";
import { smvbasen } from "@/content/smvbasen-case-study";

export const metadata: Metadata = {
  title: smvbasen.title,
  description: smvbasen.description,
};

export default function SmvbasenCaseStudyPage() {
  return (
    <PublishedCaseStudy study={smvbasen}>
      <p className="case-study-intro"><em>{article.intro}</em></p>
      <h2 id="explore-the-workflow">Explore the workflow</h2>
      <p>Explore the saved workflow graph. Select a branch or click a node to see what it does.</p>
      <div>
        <p className="mb-2 text-sm font-semibold text-on-surface-variant">Read-only workflow</p>
        <WorkflowViewer />
      </div>

      {article.sections.map((section) => (
        <Fragment key={section.id}>
          <h2 id={section.id}>{section.title}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>
              {paragraph.split("**").map((part, index) => (
                index % 2 ? <strong key={index}>{part}</strong> : part
              ))}
            </p>
          ))}
        </Fragment>
      ))}
    </PublishedCaseStudy>
  );
}
