import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { getTravelJourneys, getTravelJourney } from "@/lib/sanity/loadData";
import { travelPhotos } from "@/lib/travel-photos";

export async function generateStaticParams() {
  const journeys = await getTravelJourneys();
  return journeys.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const journey = await getTravelJourney(slug);
  if (!journey) return { title: "Journey Not Found | Mirza Mahad Baig" };

  return {
    title: `${journey.title} | Off-Screen`,
    description: journey.summary,
  };
}

export default async function TravelDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const journey = await getTravelJourney(slug);
  if (!journey) notFound();

  const photos = travelPhotos(journey);

  return (
    <article className="mx-auto max-w-[1200px] px-6 py-10 sm:px-8 sm:py-16">
      <Link href="/travel" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
        <ArrowLeft aria-hidden="true" className="h-4 w-4" /> All travels
      </Link>
      <header className="mb-8 mt-6 max-w-2xl">
        <h1 className="font-headline text-3xl font-black uppercase tracking-tight text-primary sm:text-5xl">{journey.title}</h1>
        {(journey.summary || journey.subtitle || journey.destination) && (
          <p className="mt-3 text-base leading-relaxed text-on-surface sm:text-lg">
            {journey.summary || journey.subtitle || journey.destination}
          </p>
        )}
      </header>
      {photos.length > 0 && (
        <section aria-label={`Photos from ${journey.title}`} className="grid items-start gap-4 sm:grid-cols-2 sm:gap-6">
          {photos.map((photo) => (
            <Image key={photo.src} src={photo.src} alt={photo.alt}
              width={photo.width ?? 1600} height={photo.height ?? 1067}
              sizes="(max-width: 640px) 100vw, 50vw"
              className="h-auto w-full border border-outline-variant"
            />
          ))}
        </section>
      )}
    </article>
  );
}
