import type { Metadata } from "next";
import { PublishedCaseStudy } from "@/components/work/PublishedCaseStudy";
import { BlogPreview, NewsletterPreview, SmvbasenCover, SocialPreview } from "@/components/work/SmvbasenVisuals";
import { WorkflowViewer } from "@/components/work/workflow/WorkflowViewer";
import { smvbasen } from "@/content/smvbasen-case-study";

export const metadata: Metadata = {
  title: smvbasen.title,
  description: smvbasen.description,
};

export default function SmvbasenCaseStudyPage() {
  return (
    <PublishedCaseStudy study={smvbasen}>
      <p className="case-study-intro">{smvbasen.subtitle}</p>
      <SmvbasenCover />
      <h2 id="the-starting-point">The starting point</h2>
      <p>SMVBasen creates content for Danish entrepreneurs and small-business owners. An idea can become a newsletter, a founder’s post, a company post, or a search article. Each format needs its own voice, assets, review and destination. The workflow prepares the material for each handoff so an editor can see what happens next.</p>

      <h2 id="three-workflows">One brand, three workflows</h2>
      <p>The saved n8n canvas, “Newsletter Campaign Sender,” contains 149 nodes and three independent form triggers. The hourly-rate brief ties the examples together. Each branch starts with its own submission.</p>

      <h3>Newsletter</h3>
      <p>The newsletter form captures the topic, audience, tone and context. An agent returns a subject, preheader, introduction, body and call to action. Supabase stores the draft, and Gmail asks an editor to approve it or request a revision. Approval updates the draft record. The last fallback emails the draft for manual review. Subscriber delivery sits outside the saved workflow.</p>
      <NewsletterPreview />

      <h3>Social</h3>
      <p>The social form captures a goal, theme, optional image and choice of personal post, company post, or both. The flow looks up posts in Supabase that meet a performance threshold, develops an angle and writes for both voices. It uses supplied or generated imagery. Buffer receives draft requests for the founder’s LinkedIn profile and the company’s LinkedIn and Facebook pages.</p>
      <SocialPreview />

      <h3>Blog</h3>
      <p>The blog form collects a topic and an optional resource. The workflow assembles an SEO article in HTML, with a lead form from ActiveCampaign and a supplied or generated featured image. Gmail handles feedback. The intended destination is a WordPress draft after approval, with gaps in the saved wiring.</p>
      <BlogPreview />

      <h2 id="architecture">The architecture and handoffs</h2>
      <p>n8n coordinates the forms, branches and integrations. OpenAI prepares drafts, revisions, copy and images. Supabase stores drafts, content history and lead-magnet metadata. Gmail collects editorial decisions, Cloudinary hosts assets, and ActiveCampaign supplies lead forms.</p>
      <p>Newsletter approval changes the state of a Supabase record. Social content is handed off as Buffer drafts. The blog branch aims to create a WordPress draft. An editorial approval records a decision. Delivery needs its own confirmation at the destination.</p>

      <h2 id="explore-the-workflow">Explore the workflow</h2>
      <p>Explore the saved workflow graph. Select a branch or click a node to see what it does.</p>
      <div>
        <p className="mb-2 text-sm font-semibold text-on-surface-variant">Read-only workflow</p>
        <WorkflowViewer />
      </div>

      <h2 id="workflow-review">What the workflow review revealed</h2>
      <h3>Keep the review tied to a draft version</h3>
      <p>In the newsletter flow, the database record, model output and approval email need to refer to the same version. Some saved Merge nodes emit separate items, and later revision prompts start from the original draft. If someone asks for a second change, that prompt can reintroduce copy already changed in the first revision.</p>
      <h3>Carry the approved article to WordPress</h3>
      <p>The initial approval path uses a hardcoded sample. Later paths expect article fields on the approval response. The destination request needs to pull the exact approved article and media, even when the review response carries only a decision and comments. These were findings from the saved workflow review.</p>

      <h2 id="final-thoughts">Final thoughts</h2>
      <p>The model helps create the draft. The workflow establishes who reviews it, which version they approve, and where it goes. Tracking the draft through review gives each handoff a clear outcome.</p>
      <p className="text-sm text-on-surface-variant"><strong>Review status.</strong> This case study documents the saved workflow design. The workflow was described as unpublished at review. The supplied export marks it active, and external delivery was not verified end to end.</p>
    </PublishedCaseStudy>
  );
}
