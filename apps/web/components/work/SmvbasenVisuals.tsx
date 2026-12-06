import { FileText, Mail, MessageSquareText } from "lucide-react";

const previewFrame = "rounded border border-outline-variant bg-surface-container-low p-4 sm:p-5";

export function SmvbasenCover({ compact = false }: { compact?: boolean }) {
  const outputs = [
    { icon: Mail, title: "Newsletter", copy: "What you charge is only half the story." },
    { icon: MessageSquareText, title: "Social", copy: "Count the hours you never invoice." },
    { icon: FileText, title: "Blog", copy: "Calculate a rate that covers your working week." },
  ];
  return (
    <figure className={`!m-0 flex h-full flex-col justify-center overflow-hidden border-outline-variant bg-[#172d28] text-[#f0f8ee] ${compact ? "p-3 sm:p-5" : "rounded-lg border p-5 sm:p-8"}`}>
      <figcaption className="!mb-2 !mt-0 !text-left text-xs font-semibold !text-[#bce1ba]">Illustrative preview</figcaption>
      <p className={`font-headline font-bold leading-tight ${compact ? "mb-2 text-base sm:text-xl" : "mb-5 text-2xl sm:text-3xl"}`}>
        How to calculate your real hourly rate
      </p>
      <div className={`grid gap-2 ${compact ? "grid-cols-3" : "sm:grid-cols-3"}`}>
        {outputs.map(({ icon: Icon, title, copy }) => (
          <div key={title} className="min-w-0 rounded border border-[#52786c] bg-[#213d35] p-2 sm:p-3">
            <Icon size={16} className="mb-1 text-[#bce1ba]" aria-hidden />
            <p className="text-xs font-bold text-[#bce1ba]">{title}</p>
            <p className="mt-1 text-xs leading-snug">{copy}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}

export function NewsletterPreview() {
  return (
    <figure className={previewFrame}>
      <figcaption className="!mb-3 !mt-0 !text-left font-semibold !text-primary">Illustrative preview</figcaption>
      <p className="mb-3 text-sm"><strong>Revision requested</strong> · Lead with the difference between what you charge and what you actually earn.</p>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded border border-outline-variant bg-surface p-3 text-sm"><strong>Before</strong><p>Calculating your hourly rate starts with a list of costs.</p></div>
        <div className="rounded border border-outline-variant bg-surface p-3 text-sm"><strong>Revised draft</strong><p>What you charge per hour can look good on paper. What you earn changes once you count the hours you never invoice.</p></div>
      </div>
    </figure>
  );
}

export function SocialPreview() {
  return (
    <figure className={previewFrame}>
      <figcaption className="!mb-3 !mt-0 !text-left font-semibold !text-primary">Illustrative preview</figcaption>
      <dl className="space-y-3 text-sm">
        <div><dt className="font-bold">Claus · founder voice</dt><dd>My invoice tells me what I charged. To work out what I earned per hour, I have to count the time I didn’t bill.</dd></div>
        <div><dt className="font-bold">SMVBasen · company voice</dt><dd>To find your real hourly rate, count the hours you spend running the business as well as the hours you bill.</dd></div>
      </dl>
    </figure>
  );
}

export function BlogPreview() {
  return (
    <figure className="overflow-hidden rounded border border-outline-variant bg-surface-container-low">
      <figcaption className="!m-0 px-4 pt-4 !text-left font-semibold !text-primary sm:px-5">Illustrative preview</figcaption>
      <p className="px-4 pb-4 pt-2 font-headline text-xl font-bold text-primary sm:px-5">How to calculate your real hourly rate</p>
      <div role="img" aria-label="Illustrated featured image showing billable hours, admin time and overhead costs feeding into the real hourly rate"
        className="grid gap-2 bg-[#172d28] px-5 py-5 text-center text-sm font-semibold text-[#f0f8ee] sm:grid-cols-3">
        {["Billable hours", "Admin time", "Overheads"].map((label) => <span key={label} className="rounded border border-[#52786c] p-2">{label}</span>)}
        <span className="rounded bg-[#bce1ba] p-2 text-[#172d28] sm:col-span-3">Real hourly rate</span>
      </div>
      <div className="space-y-3 p-4 text-sm sm:p-5">
        <p>Start by adding your working hours. Include the time you spend on proposals, admin and invoicing.</p>
        <div className="rounded border border-outline-variant bg-surface p-3">
          <p className="font-semibold">In-article lead form · Hourly rate worksheet</p>
          <span className="mt-2 block rounded border border-outline-variant p-2 text-on-surface-variant">Email address</span>
        </div>
      </div>
    </figure>
  );
}
