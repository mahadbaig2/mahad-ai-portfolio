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
        <section
          aria-label={`Photos from ${journey.title}`}
          tabIndex={0}
          className="overflow-x-auto pb-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <div className="grid w-max grid-flow-col-dense auto-cols-[clamp(9rem,22vw,17rem)] grid-rows-[repeat(2,clamp(7rem,17vw,12.5rem))] gap-2 sm:gap-3">
            {photos.map((photo, index) => (
              <div
                key={photo.src}
                className={`relative overflow-hidden border border-outline-variant bg-surface-container-low ${index % 5 === 0 ? "row-span-2" : index % 5 === 3 ? "col-span-2" : ""}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={index % 5 === 3 ? "(max-width: 640px) 18rem, 34rem" : "(max-width: 640px) 9rem, 17rem"}
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
