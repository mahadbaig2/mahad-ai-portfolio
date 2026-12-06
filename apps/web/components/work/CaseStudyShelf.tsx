import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import caseStudies from "@/content/medium-case-studies.json";
import { smvbasen } from "@/content/smvbasen-case-study";

export function CaseStudyShelf({ excludeSlug, includeSmvbasen = false, featured = false }: { excludeSlug?: string; includeSmvbasen?: boolean; featured?: boolean }) {
  const entries = featured
    ? caseStudies.map((study) => study.slug === "lispine-healthcare-website" ? smvbasen : study)
    : includeSmvbasen ? [...caseStudies, smvbasen] : caseStudies;
  const studies = entries.filter((study) => study.slug !== excludeSlug);
  if (includeSmvbasen && !excludeSlug) {
    studies.sort((a, b) => Date.parse(b.published) - Date.parse(a.published));
  }

  return (
    <div className={`grid gap-x-8 gap-y-12 sm:grid-cols-2 ${excludeSlug && studies.length === 3 ? "lg:grid-cols-3" : ""}`}>
      {studies.map((study) => (
        <article key={study.slug} className="min-w-0">
          <Link href={`/work/${study.slug}`} className="group block">
            <div className="aspect-[16/10] overflow-hidden border border-outline-variant bg-surface-container">
              {/* eslint-disable-next-line @next/next/no-img-element -- Preserve the original artwork. */}
              <img src={study.cover} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]" />
            </div>
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-on-surface-variant">{study.role}</p>
                <h3 className="mt-1 font-headline text-2xl font-bold text-primary group-hover:underline sm:text-3xl">{study.project}</h3>
              </div>
              <ArrowUpRight aria-hidden="true" className="mt-5 h-5 w-5 shrink-0 text-primary" />
            </div>
            <p className="mt-2 text-on-surface-variant">{study.description}</p>
          </Link>
        </article>
      ))}
    </div>
  );
}
