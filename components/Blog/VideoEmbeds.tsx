import { toVideoEmbed, type BlogMedia } from "@/lib/blog";

/** Renders YouTube (privacy-enhanced) and Vimeo videos from a post's media list. Other URLs are ignored. */
const VideoEmbeds = ({ media }: { media?: BlogMedia[] | null }) => {
  const videos = (media || [])
    .filter((m) => m && m.kind !== "image" && typeof m.url === "string")
    .map((m) => ({ item: m, embed: toVideoEmbed(m.url) }))
    .filter(
      (v): v is { item: BlogMedia; embed: NonNullable<ReturnType<typeof toVideoEmbed>> } => v.embed !== null,
    );

  if (videos.length === 0) return null;

  return (
    <section aria-label="Videos" className="mt-12 space-y-8">
      {videos.map(({ item, embed }, i) => (
        <figure key={`${embed.src}-${i}`}>
          <div className="relative aspect-video overflow-hidden rounded-lg bg-black shadow-solid-13">
            <iframe
              src={embed.src}
              title={item.title || "Embedded video"}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
          {(item.title || item.credit) && (
            <figcaption className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              {item.title}
              {item.title && item.credit ? " — " : ""}
              {item.credit}
            </figcaption>
          )}
        </figure>
      ))}
    </section>
  );
};

export default VideoEmbeds;
