export type WorkflowNode = { id: string; label: string; type: string; x: number; y: number };
export type WorkflowEdge = {
  id: string; source: string; target: string;
  kind: "main" | "ai_languageModel" | "ai_outputParser"; out: number; in: number;
};
export const BRANCHES = ["Newsletter", "Social", "Blog"] as const;
export type Branch = (typeof BRANCHES)[number];
export type WorkflowGraph = {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  entries: Record<Branch, string>;
};

export const NODE_WIDTH = 116;
export const NODE_HEIGHT = 66;

export function branchNodes(graph: WorkflowGraph, branch: Branch) {
  const ids = new Set<string>();
  const pending = [graph.entries[branch]];
  while (pending.length) {
    const id = pending.pop()!;
    if (ids.has(id)) continue;
    ids.add(id);
    for (const edge of graph.edges) {
      if (edge.kind === "main" && edge.source === id) pending.push(edge.target);
      if (edge.kind !== "main" && edge.target === id) pending.push(edge.source);
    }
  }
  return graph.nodes.filter((node) => ids.has(node.id));
}

export const nodeNotes: Record<string, string> = {
  "Email Automation Form": "Collects the newsletter topic, audience, tone and context for the draft agent.",
  "Content Generator Form": "Collects the social goal, theme, optional image and choice of personal, company or both voices.",
  "Blog Generator Form1": "Collects an article topic and an optional resource for the blog branch.",
  "Get many rows": "Looks up prior social posts that meet the configured performance threshold.",
  "Send Newsletter Draft": "Asks the editor to approve the stored draft or return revision feedback.",
  "Send Manually": "Emails the draft for manual review when the automated approval loop reaches its final fallback.",
  "Email Approved": "Updates the Supabase draft record to reflect editorial approval.",
  "Email Approved3": "Updates the Supabase draft record after a later approval.",
  "Email Approved4": "Updates the Supabase draft record after a later approval.",
  "Switch": "Routes the generated angle and voice-specific copy to the personal path, company path, or both.",
  "Linkedin Personal1": "Requests a Buffer draft for the founder’s LinkedIn profile using generated imagery.",
  "Linkedin Personal2": "Requests a Buffer draft for the founder’s LinkedIn profile using supplied imagery.",
  "Linkedin Company1": "Requests a Buffer draft for the company’s LinkedIn profile using supplied imagery.",
  "Linkedin Company2": "Requests a Buffer draft for the company’s LinkedIn profile using generated imagery.",
  "Facebook Company1": "Requests a Buffer draft for the company’s Facebook page using supplied imagery.",
  "Facebook Company2": "Requests a Buffer draft for the company’s Facebook page using generated imagery.",
  "Get Custom Form": "Fetches a custom lead form from ActiveCampaign for the article.",
  "Get Dropdown Option": "Fetches the selected lead-form option from ActiveCampaign.",
  "Send Content for Approval": "Sends the blog draft for editorial review and waits for a response.",
  "Approval Result": "Routes the first review decision. The approval output goes through a sample-based path.",
  "Wordpress Request": "The initial WordPress draft request uses a hardcoded sample in the saved design.",
  "Wordpress Request2": "Attempts to create a WordPress draft using article fields expected on the approval response.",
  "Wordpress Request3": "Attempts to create a WordPress draft using article fields expected on the later approval response.",
};

export const typeNotes: Record<string, string> = {
  "Form": "Collects a decision or additional input.",
  "Conditional": "Routes items according to a saved condition.",
  "Supabase": "Reads or writes editorial records and supporting data.",
  "Fields": "Prepares data fields for the next step.",
  "Merge": "Brings separate inputs together according to the saved merge settings.",
  "AI agent": "Uses a linked model to prepare or revise editorial content.",
  "OpenAI model": "Provides model support to a connected AI step.",
  "Structured parser": "Checks and structures output from a connected AI step.",
  "Gmail": "Sends an editorial email or waits for an editorial response.",
  "Cloudinary": "Handles media assets for use in later steps.",
  "HTTP request": "Calls an external service for the connected step.",
  "File conversion": "Converts data into a file for downstream use.",
  "OpenAI": "Generates or transforms copy or imagery.",
  "Aggregate": "Collects multiple items for the next step.",
  "Split items": "Separates a list into individual items.",
  "Transform": "Transforms data before passing it to the next step.",
};
