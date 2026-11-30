import Image from "next/image";

export type EditorialPhoto = { src: string; alt: string; caption?: string; wide?: boolean };
export type EditorialPerson = { name: string; role: string };

export function SectionHead({ eyebrow, title, light = false, center = false }: { eyebrow: string; title: string; light?: boolean; center?: boolean }) {
  return (
    <div className={`mb-10 border-b pb-5 md:mb-12 ${light ? "border-paper/20" : "border-ink/15"} ${center ? "text-center" : ""}`}>
      <p className={`mb-2 font-nav text-[11px] uppercase tracking-widest2 ${light ? "text-[#d4af37]" : "text-gray-600"}`}>{eyebrow}</p>
      <h2 className="font-display text-4xl sm:text-5xl">{title}</h2>
    </div>
  );
}

/** Masonry-style grid: wide photos span two columns. `tile="3/4"` matches 3:4
 * camera frames exactly, and its wide (3:2) tiles line up with two portrait tiles. */
export function PhotoGrid({ photos, columns = 4, tile = "2/3", zoom = true }: { photos: EditorialPhoto[]; columns?: 3 | 4; tile?: "2/3" | "3/4"; zoom?: boolean }) {
  const portrait = tile === "3/4" ? "aspect-[3/4]" : "aspect-[2/3]";
  return (
    <div className={`grid grid-flow-dense grid-cols-2 gap-3 sm:gap-4 ${columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
      {photos.map((photo) => (
        <figure key={photo.src} className={`group relative overflow-hidden rounded-md bg-gray-200 ${photo.wide ? "col-span-2 aspect-[3/2]" : portrait}`}>
          <Image
            unoptimized
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={photo.wide ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
            className={tile === "3/4" || !zoom ? "object-cover" : "object-cover object-[center_22%] transition-transform duration-700 group-hover:scale-105"}
          />
          {photo.caption && (
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-3 pt-10 font-nav text-[10px] uppercase tracking-widest2 text-paper">
              {photo.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

/** Endless, auto-scrolling photo strip (pauses on hover; static and scrollable
 * with reduced motion). Uses the .film-reel styles in globals.css. */
export function PhotoReel({ photos, label }: { photos: EditorialPhoto[]; label: string }) {
  return (
    <div className="film-reel relative overflow-hidden" role="region" aria-label={label}>
      <div className="film-track flex w-max" style={{ animationDuration: `${photos.length * 4}s` }}>
        {[false, true].map((duplicate) => (
          <ul key={String(duplicate)} aria-hidden={duplicate || undefined} className="film-group flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4">
            {photos.map((photo) => (
              <li key={photo.src} className="relative aspect-[3/4] w-[62vw] shrink-0 overflow-hidden rounded-md bg-gray-800 sm:w-[300px] lg:w-[340px]">
                <Image
                  unoptimized
                  src={photo.src}
                  alt={duplicate ? "" : photo.alt}
                  fill
                  sizes="(max-width: 640px) 62vw, 340px"
                  className="object-cover object-[center_22%]"
                />
                {photo.caption && (
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-3 pt-10 font-nav text-[10px] uppercase tracking-widest2 text-paper">
                    {photo.caption}
                  </span>
                )}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Name and role cards, for speakers, guests and honourees. Cell borders
 * (not a gap background) so a part-filled last row leaves no grey blocks. */
export function PeopleGrid({ people, light = false }: { people: EditorialPerson[]; light?: boolean }) {
  return (
    <ul className={`grid grid-cols-1 border-l border-t sm:grid-cols-2 lg:grid-cols-3 ${light ? "border-paper/15" : "border-ink/15"}`}>
      {people.map((person) => (
        <li key={person.name} className={`border-b border-r p-6 ${light ? "border-paper/15" : "border-ink/15"}`}>
          <p className="font-display text-2xl leading-tight">{person.name}</p>
          <p className={`mt-2 text-sm ${light ? "text-paper/70" : "text-gray-600"}`}>{person.role}</p>
        </li>
      ))}
    </ul>
  );
}
