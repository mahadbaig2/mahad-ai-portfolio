import { urlForImage } from "@/lib/sanity/image";
import type { CmsTravelJourney } from "@/lib/sanity/loadData";

const localAlbums: Record<string, { folder: string; photos: [string, string][] }> = {
  "the-road-to-khunjerab": {
    folder: "khunjerab",
    photos: [
      ["lulusar-motorcycle", "Mahad with his loaded Yamaha beside Lulusar Lake"],
      ["lulusar-lake", "Blue water and bare slopes at Lulusar Lake beyond Naran"],
      ["babusar-road", "The curving road down from Babusar Top"],
      ["river-stop", "Mahad beside his Yamaha at a roadside stop above turquoise water"],
      ["evening-stop", "Mahad in his riding jacket at an evening stop in the valley"],
      ["nanga-parbat-viewpoint", "A Nanga Parbat viewpoint sign with snow-covered mountains behind it"],
      ["rakaposhi-valley", "Snow-covered mountains above a green valley on the approach to Hunza"],
      ["karakoram-highway", "The Karakoram Highway winding past a green valley and rocky slopes"],
      ["rakaposhi-overlook", "Mahad looking out toward Rakaposhi from a mountain overlook"],
      ["hunza-river", "A glimpse of the turquoise Hunza River through trees"],
      ["passu-cones", "The jagged Passu Cones rising above a wide gravel valley"],
      ["hunza-rooftops", "Stone rooftops below wooded slopes in Hunza"],
      ["hunza-terrace", "Mahad standing on a stone terrace overlooking a valley in Hunza"],
      ["khunjerab-gate", "Mahad at the border gate beneath snow-covered mountains at Khunjerab Pass"],
    ],
  },
  "scuba-diving": {
    folder: "scuba-diving",
    photos: [
      ["underwater", "Mahad underwater in a dive mask with bubbles rising above him"],
      ["gear-on-shore", "Dive gear laid out on the rocky shore"],
      ["getting-ready", "Mahad adjusting his dive mask at the edge of the boat"],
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

type TravelPhoto = { src: string; alt: string };

export function travelPhotos(journey: CmsTravelJourney): TravelPhoto[] {
  const photos = new Map<string, TravelPhoto>();
  for (const image of [journey.heroImage, ...(journey.gallery ?? [])]) {
    const src = urlForImage(image)?.width(1600).url();
    if (!src) continue;
    photos.set(src, {
      src,
      alt: image.alt || journey.title,
    });
  }
  const album = localAlbums[journey.slug];
  if (album && (!photos.size || journey.slug === "the-road-to-khunjerab")) {
    return album.photos.map(([name, alt]) => ({
      src: `/images/travel/${album.folder}/${name}.webp`,
      alt,
    }));
  }
  return [...photos.values()];
}
