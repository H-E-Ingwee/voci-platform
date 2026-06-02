import { StorageImage } from "@/components/ui/storage-image";

export function TeamMemberCard({
  name,
  title,
  bio,
  image,
  featured,
}: {
  name: string;
  title: string;
  bio: string;
  image: string;
  featured?: boolean;
}) {
  return (
    <article
      className={
        featured
          ? "rounded-3xl border-2 border-[var(--voci-gold)]/40 bg-white p-8 shadow-xl md:col-span-2 md:flex md:gap-8 md:items-center"
          : "rounded-2xl border border-[var(--voci-border)] bg-white p-6 shadow-sm"
      }
    >
      <div className={featured ? "shrink-0 mx-auto md:mx-0" : "mx-auto"}>
        <StorageImage
          src={image}
          alt={name}
          width={featured ? 160 : 120}
          height={featured ? 160 : 120}
          className={
            featured
              ? "h-40 w-40 rounded-full border-4 border-[var(--voci-gold)] object-cover"
              : "mx-auto h-28 w-28 rounded-full border-4 border-[var(--voci-blue)] object-cover"
          }
        />
      </div>
      <div className={featured ? "mt-6 md:mt-0 text-center md:text-left" : "mt-4 text-center"}>
        <h3 className="font-display text-xl font-bold text-[var(--voci-dark-blue)]">{name}</h3>
        <p className="mt-1 text-sm font-bold text-[var(--voci-red)]">{title}</p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--voci-gray-text)]">{bio}</p>
      </div>
    </article>
  );
}
