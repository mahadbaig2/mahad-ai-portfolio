import { urlForImage } from "@/lib/sanity/image";
import type { CmsTravelJourney } from "@/lib/sanity/loadData";

const localAlbums: Record<string, { folder: string; photos: [string, string][] }> = {
  "the-road-to-khunjerab": {
    folder: "khunjerab",
    photos: [
      ["border", "A rider beneath the Pakistani flag at the Khunjerab border gate"],
      ["babusar-top", "A rider with a helmet beside the Babusar Top sign"],
      ["motorcycle-stop", "Motorcycles parked beside a mountain valley"],
      ["mountain-ride", "A view of the mountain road from behind another rider"],
      ["valley-road", "A figure on an empty road through a rocky valley"],
      ["mountain-pass", "A motorcyclist paused on a mountain road"],
      ["portrait", "Portrait of a man in a feathered cap against a stone wall"],
      ["rider", "A rider sitting on a motorcycle beside a rocky slope"],
      ["mirror", "A rider reflected in a motorcycle mirror"],
      ["valley", "A road beneath mountain slopes and a line of trees"],
      ["helmet", "A motorcycle helmet beneath the clouds"],
    ],
  },
  "islamabad-trails": {
    folder: "islamabad",
    photos: [
      ["woodland-trail", "Sunlight falling across a woodland trail in Islamabad"],
      ["overlook", "A view down from the trail through tree branches"],
      ["rocky-path", "A rocky path winding through green woodland"],
      ["branches", "Branches and undergrowth beside the trail"],
      ["city-through-trees", "Islamabad seen through trees from above"],
      ["skyline", "The Islamabad skyline through a layer of haze"],
    ],
  },
};

type TravelPhoto = { src: string; alt: string; width?: number; height?: number };

export function travelPhotos(journey: CmsTravelJourney): TravelPhoto[] {
  const photos = new Map<string, TravelPhoto>();
  for (const image of [journey.heroImage, ...(journey.gallery ?? [])]) {
    const src = urlForImage(image)?.width(1600).url();
    if (!src) continue;
    const dimensions = image.asset?._ref?.match(/-(\d+)x(\d+)-/);
    photos.set(src, {
      src,
      alt: image.alt || journey.title,
      width: dimensions ? Number(dimensions[1]) : undefined,
      height: dimensions ? Number(dimensions[2]) : undefined,
    });
  }
  const album = localAlbums[journey.slug];
  if (!photos.size && album) {
    album.photos.forEach(([name, alt]) => {
      const src = `/images/travel/${album.folder}/${name}.webp`;
      photos.set(src, { src, alt, width: 1080, height: album.folder === "islamabad" ? 1440 : ["babusar-top", "valley-road"].includes(name) ? 1439 : 1438 });
    });
  }
  return [...photos.values()];
}
