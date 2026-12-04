import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const imageExtensions = new Set([
  ".avif",
  ".gif",
  ".jpeg",
  ".jpg",
  ".png",
  ".webp",
]);

const descriptions: Record<string, string> = {
  "Screenshot 2025-07-05 204155.png": "A white webpage with two outlined text boxes.",
  "image9.jpg": "A cartoon figure looks over a green valley and wonders whether they’re providing value to the shareholders.",
  "image11.jpg": "A glowing CRT television in a wood-paneled room at night.",
  "image12.jpg": "A cat and its reflection against a bright blue background. The text reads: Despite everything, it’s still you.",
  "image14.jpg": "White text and small illustrated figures against a black, starry sky.",
  "image17.jpg": "Orange clouds above a chain-link fence at dusk.",
  "image18.jpg": "A red sunset through classroom windows, with students in silhouette.",
  "image20.jpg": "Two pale hands reach toward a tiny blue planet in darkness.",
  "image21.jpg": "A blocky sunset framed by a wooden opening in Minecraft.",
  "image25.jpg": "White text over a low-poly game scene: Protect your dreams, no matter how far you have to go.",
  "image28.jpg": "A grayscale lion beside the words: The lion is financially unstable.",
  "image29.jpg": "A suited figure faces a blazing horizon, with the words small dih, big dreams.",
  "image30.jpg": "A person looks out over city lights beside the word Damn.",
  "image31.jpg": "A chaotic volleyball thumbnail asking: Did he make it?",
  "image32.jpg": "An illustrated character turns away from a computer displaying code.",
  "image33.jpg": "An illustrated character holds up a copy of The C++ Programming Language.",
  "image35.jpg": "A gray disc and faint white text against a black background.",
  "image36.jpg": "A person sits among rocks overlooking a moonlit coastline.",
  "image37.jpg": "Someone sits at a desk with a laptop in the middle of shallow turquoise water.",
  "image38.jpg": "A swimmer in turquoise water at sunset, captioned: i just be chillin fr.",
  "image40.jpg": "A lit stone tower in a thunderstorm, captioned: I’ll be in my office.",
  "image47.jpg": "A game screenshot of a small vehicle on a slope above the ocean at sunset.",
  "image51.jpg": "A game screenshot looking out through a curved windshield over blue water and mountains.",
  "image52.jpg": "A game screenshot of a rocky island seen through a curved windshield.",
  "image53.jpg": "A view into bright blue water framed by white foam.",
  "image54.jpg": "A rocky silhouette on the shoreline with the sun setting behind it.",
  "image55.jpg": "Dark ocean waves beneath low sunset clouds.",
  "image56.jpg": "A gold sunset reflected in the ocean between rocky shores.",
  "image57.jpg": "Mechanical legs on a dark seabed.",
  "image58.jpg": "A diagram of a projectile electron and the bremsstrahlung X-rays it produces.",
  "image59.jpg": "A person beside a road at sunset. The text reads: Mistakes are meant to guide you, not to define you.",
  "image60.jpg": "A painting of a person with their head in their hands at a cluttered desk.",
  "image61.jpg": "A physics diagram showing electron trajectories around a nucleus.",
  "image63.jpg": "A person reads a sheet of paper in front of purple lights and a grid.",
  "image64.jpg": "A dark underwater game scene with a long creature in the distance.",
  "image66.jpg": "Several short lines of white text centered on a black background.",
  "image67.jpg": "A green pixel face on a dark screen with visible scanlines.",
  "image68.jpg": "A group of penguins on a rocky beach.",
  "image69.jpg": "A view through a vehicle windshield in a deep blue underwater game scene.",
  "image70.jpg": "A bright red-orange sky over a distant landscape.",
  "image71.jpg": "Green aurora above dark water.",
  "image72.jpg": "A bright moon over a reddish sky with streaks of green and purple.",
  "image73.jpg": "A close-up portrait of Krishna with a white tilak and gold ornaments.",
  "image75.jpg": "A pixel-art car on a road at night with green text above it.",
  "image76.jpg": "A chat screenshot: too weak to write on stone, followed by the correction Too strong.",
  "image77.jpg": "A pixel-art wizard hat beside a text box over a sunset.",
  "image79.jpg": "A purple pixel-art wizard hat against a brown background.",
  "image80.png": "A character stands in a rocky landscape in a game screenshot.",
  "image81.png": "A game character looks out over an expanse of bright reflected sunlight.",
  "image82.jpg": "A dark computer window with two panes of text.",
  "image83.jpg": "A Minecraft garden with flowers and signs.",
  "image84.jpg": "A Minecraft view looking down at flowers and signs next to a tree.",
  "image85.png": "A top-down game map with paths, buildings, and a patch of blue water.",
};

const cover = "image37.jpg";
const imageUrl = (name: string) => `/randomimg/${encodeURIComponent(name)}`;
const imageDirectory = path.join(process.cwd(), "public", "randomimg");

async function getImageNames() {
  const entries = await readdir(imageDirectory, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && imageExtensions.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name);
}

export async function getRandomImageUrls() {
  return (await getImageNames()).map(imageUrl).sort();
}

export async function getShelfImages() {
  const names = (await getImageNames()).sort();
  const coverIndex = names.indexOf(cover);
  if (coverIndex > 0) names.unshift(...names.splice(coverIndex, 1));

  return Promise.all(names.map(async (name) => {
    const { autoOrient: { width, height } } = await sharp(path.join(imageDirectory, name)).metadata();
    return {
      src: imageUrl(name),
      alt: descriptions[name] ?? `Image from the collection: ${name}`,
      width,
      height,
    };
  }));
}