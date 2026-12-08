import { urlForImage } from "@/lib/sanity/image";
import type { CmsTravelJourney } from "@/lib/sanity/loadData";

const localAlbums: Record<string, { folder: string; photos: [string, string][] }> = {
  "the-road-to-khunjerab": {
    folder: "khunjerab",
    photos: [
      ["yamaha-riverside", "Mahad on his loaded Yamaha beside turquoise water"],
      ["packing-for-the-ride", "A helmet, riding gear and luggage laid out for the trip"],
      ["lulusar-lake-stop", "Mahad and his Yamaha on the shore of Lulusar Lake"],
      ["riding-babusar", "Mahad on his motorcycle above a broad mountain valley near Babusar Top"],
      ["nanga-parbat-viewpoint", "A Nanga Parbat viewpoint sign with snow-covered mountains behind it"],
      ["rakaposhi-valley", "A snow-covered peak above the green valley on the way to Hunza"],
      ["river-through-the-valley", "A turquoise river cutting through a steep-sided valley"],
      ["rakaposhi-lookout", "Mahad standing at an overlook facing Rakaposhi"],
      ["hunza-river", "A glimpse of the turquoise Hunza River through trees"],
      ["hunza-terrace", "Mahad standing on a stone terrace overlooking the valley in Hunza"],
      ["snowy-karakoram-peak", "A snowy Karakoram peak under a clear blue sky"],
      ["motorcycle-at-passu", "A loaded Yamaha parked below the jagged Passu Cones"],
      ["alpenglow", "The last light illuminating a snowy peak above a dark ridge"],
      ["clouds-over-the-range", "Clouds lifting above a snow-covered mountain range"],
      ["khunjerab-border-gate", "Mahad beneath the Pakistani flag at the Khunjerab border gate"],
    ],
  },
  "skardu": {
    folder: "skardu",
    photos: [
      ["mountain-meadow", "Mahad standing in a meadow below snow-dusted mountains"],
      ["valley-road", "A paved road winding between steep valley walls"],
      ["waterfall", "A waterfall fanning across a dark rock face"],
      ["lake-reflection", "A still lake reflecting the mountain slopes and clouds"],
      ["rocky-stream", "Mahad sitting on a boulder in a rocky streambed"],
      ["mountain-switchbacks", "Switchbacks tracing the slopes of a broad mountain valley"],
      ["boats-on-the-lake", "Boats moored on a lake below a cloudy mountain ridge"],
      ["valley-at-dusk", "Mahad looking out across a broad valley at dusk"],
      ["snowfield", "Mahad standing in an open snowfield"],
      ["snowy-ridges", "Dark ridgelines cutting through the snow on a mountain face"],
    ],
  },
  "scuba-diving": {
    folder: "scuba-diving",
    photos: [
      ["gear-on-shore", "Dive bags and orange flotation gear on the rocky shore"],
      ["getting-ready", "Divers getting ready at the edge of the boat"],
      ["on-the-boat", "Mahad and fellow divers on the boat"],
      ["underwater", "Two scuba divers below the surface"],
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
