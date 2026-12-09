"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { trackPortfolioEvent } from "@/lib/analytics";

export function PortfolioAnalytics() {
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    const entry = pathname?.match(/^\/(writing|blog|work)\/([a-z0-9-]+)\/?$/);
    if (entry) {
      const [, section, slug] = entry;
      trackPortfolioEvent(section === "work" ? "case_study_view" : "article_view", { content_slug: slug });
    }
  }, [pathname]);

  useEffect(() => {
    function trackLink(event: MouseEvent) {
      if (event.type === "auxclick" && event.button !== 1) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!link) return;

      const resumeAction = link.getAttribute("data-resume-action");
      if (resumeAction === "download" || resumeAction === "request") {
        trackPortfolioEvent(resumeAction === "download" ? "resume_download_click" : "resume_request_click");
      } else if (link.getAttribute("href")?.startsWith("mailto:")) {
        trackPortfolioEvent("contact_click", { contact_method: "email" });
      } else if (link.hasAttribute("data-linkedin-contact")) {
        trackPortfolioEvent("contact_click", { contact_method: "linkedin" });
      }
    }

    document.addEventListener("click", trackLink, true);
    document.addEventListener("auxclick", trackLink, true);
    return () => {
      document.removeEventListener("click", trackLink, true);
      document.removeEventListener("auxclick", trackLink, true);
    };
  }, []);

  return null;
}
