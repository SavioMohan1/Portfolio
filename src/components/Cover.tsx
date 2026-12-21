// Twelve square illustrations share one image request. Each SVG shows
// one tile, inset slightly to avoid seams while scaling or tilting.
const tiles = {
  desk: 0,
  road: 1,
  cube: 2,
  star: 3,
  bridge: 4,
  ranker: 5,
  auction: 6,
  ship: 7,
  servers: 8,
  campus: 9,
  translator: 10,
  assistant: 11,
};
export type Art = keyof typeof tiles;
export const sectionArt: Record<string, Art> = {
  about: "desk",
  journey: "road",
  originals: "cube",
  picks: "star",
  skills: "servers",
  moments: "campus",
  story: "bridge",
};
export function Cover({
  art,
  variant = "landscape",
}: {
  art: Art;
  variant?: "landscape" | "poster" | "pick" | "profile";
}) {
  const i = tiles[art];
  const x = (i % 3) * 100 + 1,
    y = Math.floor(i / 3) * 100 + 1;
  return (
    <span className={"key-art " + variant} data-art={art} aria-hidden="true">
      <svg
        viewBox={[x, y, 98, 98].join(" ")}
        preserveAspectRatio="xMidYMid slice"
      >
        <image
          href={import.meta.env.BASE_URL + "assets/covers.webp"}
          width="300"
          height="400"
          preserveAspectRatio="none"
        />
      </svg>
    </span>
  );
}
