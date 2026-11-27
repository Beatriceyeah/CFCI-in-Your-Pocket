// The small LinkedIn mark that sits at the right end of a person's row. Opens their profile in a new tab. It stops
// pointer events, so on the swipe card a tap on it is not mistaken for the start of a swipe.
export function LinkedInLink({ href, name }: { href: string; name: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${name} on LinkedIn`}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#0a66c2] text-white transition hover:brightness-110"
    >
      <svg viewBox="0 0 24 24" className="size-[1.05rem]" fill="currentColor" aria-hidden="true">
        <path d="M4.5 9h3v10.5h-3zM6 4.2a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5zM10 9h2.9v1.5c.5-.9 1.6-1.7 3.2-1.7 3 0 3.9 1.9 3.9 4.7v6h-3v-5.4c0-1.4-.2-2.6-1.8-2.6s-2.1 1.2-2.1 2.6v5.4h-3z" />
      </svg>
    </a>
  );
}
