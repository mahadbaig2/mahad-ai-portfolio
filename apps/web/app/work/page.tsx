import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CaseStudyShelf } from "@/components/work/CaseStudyShelf";

export const metadata: Metadata = {
  title: "Selected Work | Mirza Mahad Baig",
  description: "Long-form case studies on product design and engineering by Mirza Mahad Baig.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-8 sm:py-20">
      <header className="mb-10 max-w-2xl sm:mb-14">
        <h1 className="font-headline text-4xl font-black tracking-tight text-primary sm:text-6xl">Selected work</h1>
        <p className="mt-4 text-lg leading-relaxed text-on-surface-variant">
          Four case studies on designing and building products for legal teams, accountants, and patients.
        </p>
      </header>
      <section aria-labelledby="case-studies">
        <h2 id="case-studies" className="sr-only">Case studies</h2>
        <CaseStudyShelf />
      </section>
      <Link href="/playground" className="mt-14 inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4">
        Browse projects and experiments <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </div>
  );
}
