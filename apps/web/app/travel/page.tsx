import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getTravelJourneys } from "@/lib/sanity/loadData";
import { travelPhotos } from "@/lib/travel-photos";

const instagram = "https://www.instagram.com/mahadnikalpara/";

export const metadata: Metadata = {
  title: "Off-Screen // Roads, Altitude and Everything Between | Mirza Mahad Baig",
  description: "Travel photographs from motorcycle rides and walks around Pakistan by Mirza Mahad Baig.",
};

export default async function TravelPage() {
  const journeys = await getTravelJourneys();

  return (
    <div className="mx-auto max-w-[1440px] space-y-12 px-6 py-10 sm:px-8 sm:py-16">
      <header className="max-w-4xl border-b border-outline-variant pb-8">
        <p className="mb-4 font-mono text-xs font-bold uppercase tracking-widest text-primary">Off-screen</p>
        <h1 className="mb-6 font-headline text-3xl font-black uppercase leading-none tracking-tight text-primary sm:text-5xl lg:text-6xl">
          Roads, Altitude and Everything Between.
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-on-surface sm:text-lg">
          I’m originally from Karachi and currently based in Islamabad. Outside software engineering and product design, I explore Pakistan on my motorcycle, following roads into high-altitude mountain passes, unfamiliar valleys, and places that make the map feel real.
        </p>
      </header>

      <section aria-labelledby="travel-albums">
        <h2 id="travel-albums" className="sr-only">Travel albums</h2>
        <div className="grid gap-8 sm:grid-cols-2">
          {journeys.map((journey) => {
            const cover = travelPhotos(journey)[0];
            return (
              <article key={journey.slug}>
                <Link href={`/travel/${journey.slug}`} className="group block border-2 border-primary bg-surface-container-lowest stamp-shadow">
                  {cover && (
                    <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-primary bg-surface-container-low">
                      <Image src={cover.src} alt="" fill sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover object-[center_37%] motion-safe:transition-transform motion-safe:group-hover:scale-[1.03]" />
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-4 p-4 sm:p-5">
                    <div>
                      <h3 className="font-headline text-xl font-bold text-primary group-hover:underline sm:text-2xl">{journey.title}</h3>
                      {journey.destination && journey.destination !== journey.title && (
                        <p className="mt-1 text-sm text-on-surface-variant">{journey.destination}</p>
                      )}
                    </div>
                    <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="travel-instagram" className="border-t border-outline-variant pt-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <h2 id="travel-instagram" className="font-headline text-2xl font-bold text-primary">Instagram</h2>
          <a href={instagram} className="inline-flex items-center gap-1 text-sm font-semibold text-primary underline underline-offset-4">
            @mahadnikalpara <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
        <iframe
          title="Instagram feed for @mahadnikalpara"
          src={`${instagram}embed/`}
          loading="lazy"
          className="mx-auto block h-[34rem] w-full max-w-[540px] rounded border border-outline-variant bg-surface-container-low sm:h-[42rem]"
        />
      </section>
    </div>
  );
}
