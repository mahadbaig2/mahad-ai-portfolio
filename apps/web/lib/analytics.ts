export type PortfolioEvent =
  | "article_view"
  | "case_study_view"
  | "contact_click"
  | "resume_download_click"
  | "resume_request_click"
  | "assistant_message_sent"
  | "assistant_response_received";

type EventParameters = { content_slug?: string; contact_method?: "email" | "linkedin" };

function queueCommand(..._command: unknown[]) {
  const analyticsWindow = window as Window & { dataLayer?: unknown[] };
  (analyticsWindow.dataLayer ??= []).push(arguments);
}

export function trackPortfolioEvent(event: PortfolioEvent, parameters: EventParameters = {}) {
  if (typeof window === "undefined") return;
  queueCommand("event", event, {
    ...parameters,
    send_to: "G-L8BS8RGH73",
    page_location: window.location.origin + window.location.pathname,
  });
}
