import { initials, type BlogAuthor } from "@/lib/blog";

const Avatar = ({ author, size = 40 }: { author?: BlogAuthor | null; size?: number }) => {
  const style = { width: size, height: size };
  if (author?.avatarUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={author.avatarUrl}
        alt={author.name}
        loading="lazy"
        decoding="async"
        style={style}
        className="shrink-0 rounded-full object-cover"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      style={{ ...style, fontSize: size * 0.38 }}
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-600 dark:bg-blue-900/30 dark:text-blue-300"
    >
      {initials(author?.name)}
    </span>
  );
};

export default Avatar;
