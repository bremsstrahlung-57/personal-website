import Image from "next/image";

type ProjectMediaItem = {
  title: string;
  type: "image" | "video";
  src: string;
};

const mediaByProject: Record<string, ProjectMediaItem[]> = {
  Daemon: [
    { title: "Daemon", type: "video", src: "/projects/daemon1.mp4" },
    { title: "Daemon preview", type: "image", src: "/projects/daemon3.jpg" },
  ],
  GETrekt: [
    { title: "GETrekt", type: "video", src: "/projects/getrekt.mp4" },
  ],
  Lodestone: [
    { title: "Lodestone", type: "video", src: "/projects/lodestone_demo.mp4" },
  ],
  lofi_radio_man: [
    { title: "lofi_radio_man", type: "image", src: "/projects/lofi_radio_man.jpg" },
  ],
  music_playr: [
    { title: "music_playr", type: "image", src: "/projects/music_playr.png" },
  ],
  Sunny: [{ title: "Sunny", type: "image", src: "/projects/sunny.jpg" }],
};

type ProjectMediaProps = {
  projectTitle: string;
};

export function ProjectMedia({ projectTitle }: ProjectMediaProps) {
  const media = mediaByProject[projectTitle];
  if (!media) return null;

  return (
    <div className="mt-4 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
      {media.map((item) => (
        <figure key={item.src} className="overflow-hidden border border-line bg-surface">
          <a
            href={item.src}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${item.title} in a new tab`}
            className="block cursor-zoom-in"
          >
            <div className="aspect-video w-full overflow-hidden">
              {item.type === "video" ? (
                <video
                  src={item.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={item.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Image
                  src={item.src}
                  alt={item.title}
                  width={640}
                  height={360}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </a>
          <figcaption className="px-3 py-2 text-sm text-muted">{item.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}
