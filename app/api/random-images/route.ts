import { readdir } from "node:fs/promises";
import path from "node:path";

const imageExtensions = new Set([
  ".avif",
  ".gif",
  ".jpeg",
  ".jpg",
  ".png",
  ".webp",
]);

export const dynamic = "force-dynamic";

export async function GET() {
  const directory = path.join(process.cwd(), "public", "randomimg");
  const entries = await readdir(directory, { withFileTypes: true });
  const images = entries
    .filter(
      (entry) =>
        entry.isFile() &&
        imageExtensions.has(path.extname(entry.name).toLowerCase()),
    )
    .map((entry) => `/randomimg/${encodeURIComponent(entry.name)}`)
    .sort();

  return Response.json(images);
}
