import type { Metadata } from "next";
import Link from "next/link";
import { ImageShelf } from "@/components/ImageShelf";
import { SiteShell } from "@/components/SiteShell";
import { getShelfImages } from "@/lib/randomImages";

export const metadata: Metadata = {
  title: "Image shelf",
  alternates: { canonical: "/images" },
  description: "Game screenshots, odd memes, and other images I’ve kept around.",
};

export default async function ImagesPage() {
  const images = await getShelfImages();

  return (
    <SiteShell>
      <div className="content-ground p-4 sm:p-8">
        <header className="pt-2">
          <Link href="/" className="link-dashed text-sm text-muted">
            ← home
          </Link>
          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Image shelf
          </h1>
          <p className="mt-3 max-w-prose text-base leading-relaxed text-muted">
            Game screenshots, odd memes, and other images I’ve kept around.
          </p>
        </header>
        <ImageShelf images={images} />
      </div>
    </SiteShell>
  );
}
