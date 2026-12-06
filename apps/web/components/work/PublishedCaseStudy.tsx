import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CaseStudyShelf } from "@/components/work/CaseStudyShelf";
import type { ReactNode } from "react";

type Study = {
  slug: string;
  role: string;
  title: string;
  headings: { id: string; title: string }[];
  published?: string;
  sourceUrl?: string;
  html?: string;
};

export function PublishedCaseStudy({ study, children }: { study: Study; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8 sm:py-16">
      <Link href="/work" className="inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline">
        <ArrowLeft aria-hidden="true" className="h-4 w-4" /> All case studies
      </Link>
      <article className="mt-8">
        <header className="mb-8 max-w-4xl border-b border-outline-variant pb-8">
          <p className="font-mono text-xs text-on-surface-variant">{study.role}</p>
          <h1 className="mt-3 font-headline text-3xl font-black leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
            {study.title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-on-surface-variant">
            <span>Mirza Mahad Baig</span>
            {study.published && <time dateTime={new Date(study.published).toISOString()}>
              {new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date(study.published))}
            </time>}
            {study.sourceUrl && <a href={study.sourceUrl} className="inline-flex items-center gap-1 text-primary underline underline-offset-4">
              Original on Medium <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>}
          </div>
        </header>
        <div className="grid items-start gap-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
          <nav aria-label="Contents" className="rounded border border-outline-variant bg-surface-container-low p-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
            <p className="mb-2 font-semibold text-primary">In this case study</p>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              {study.headings.map((heading) => (
                <li key={heading.id}>
                  <a href={`#${heading.id}`} className="block underline-offset-4 hover:underline">{heading.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          {/* This markup is a checked-in snapshot with allowlisted tags and attributes. */}
          {children ? (
            <div className="published-case-study min-w-0">{children}</div>
          ) : (
            <div className="published-case-study min-w-0" dangerouslySetInnerHTML={{ __html: study.html ?? "" }} />
          )}
        </div>
      </article>
      <section aria-labelledby="other-case-studies" className="mt-16 border-t border-outline-variant pt-8 sm:mt-20">
        <h2 id="other-case-studies" className="mb-6 font-headline text-2xl font-bold text-primary sm:text-3xl">
          Other case studies
        </h2>
        <CaseStudyShelf includeSmvbasen excludeSlug={study.slug} />
      </section>
    </div>
  );
}
