import { getRandomImageUrls } from "@/lib/randomImages";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(await getRandomImageUrls());
}
