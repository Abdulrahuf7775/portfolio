import Image from "next/image";
import type { ProjectImage, ProjectVideo } from "@/data/cv";

/**
 * Images, then videos, for a project.
 *
 * Nothing is rendered unless a real file is listed in `src/data/cv.ts`, so a
 * project with no media never shows an empty player or a placeholder.
 * Videos never autoplay: they show a poster, native controls, and load only
 * when pressed (`preload="none"`), which keeps phones from downloading video
 * data they may not watch. `playsInline` stops iOS from forcing fullscreen.
 */
export function ProjectMedia({
  videos = [],
  images = [],
  name,
}: {
  videos?: ProjectVideo[];
  images?: ProjectImage[];
  name: string;
}) {
  const playable = videos.filter((v) => v.src && v.poster);
  if (!playable.length && !images.length) return null;

  return (
    <div className="mb-5 grid gap-4">
      {images.length > 0 && (
        <div className={`grid gap-4 ${images.length > 1 ? "sm:grid-cols-2" : ""}`}>
          {images.map((img) => (
            <figure key={img.src} className="m-0 flex flex-col">
              <div
                className={`flex items-center justify-center overflow-hidden rounded-xl border border-line ${
                  img.photo ? "aspect-square bg-black/25" : "flex-1 bg-white"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="(min-width: 900px) 420px, 92vw"
                  className={
                    img.photo ? "h-full w-full object-contain" : "h-auto max-h-[520px] w-auto max-w-full object-contain"
                  }
                />
              </div>
              <figcaption className="mt-2 text-[13px] text-mute">{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {playable.map((v) => (
        <figure key={v.src} className="m-0">
          <video
            controls
            playsInline
            preload="none"
            poster={v.poster}
            aria-label={`${name}: ${v.caption}`}
            style={v.width && v.height ? { aspectRatio: `${v.width} / ${v.height}` } : undefined}
            className={`rounded-xl border border-line bg-black ${
              v.width && v.height && v.height > v.width ? "mx-auto block w-full max-w-[280px]" : "aspect-video w-full"
            }`}
          >
            <source src={v.src} type={v.type ?? "video/mp4"} />
            Your browser can&apos;t play this video.{" "}
            <a href={v.src} className="underline">
              Download it instead
            </a>
            .
          </video>
          <figcaption className="mt-2 text-center text-[13px] text-mute">
            {v.version && (
              <b className="mr-1.5 rounded-full bg-[rgb(94_234_212/0.1)] px-2 py-0.5 text-xs font-bold text-acc">
                {v.version}
              </b>
            )}
            {v.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
