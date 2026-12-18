import type { AvatarId } from "../types";
import { buddyBg } from "../data/avatars";

export function AvatarArt({
  id,
  color,
  size = 72,
}: {
  id: AvatarId;
  color: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      aria-hidden
      className="avatar-art"
    >
      <circle cx="40" cy="40" r="38" fill={buddyBg(color)} />
      {id === "fox" && (
        <>
          <path d="M18 28 L28 8 L36 28 Z" fill="#ffb347" />
          <path d="M62 28 L52 8 L44 28 Z" fill="#ffb347" />
          <circle cx="30" cy="38" r="5" fill="#fff" />
          <circle cx="50" cy="38" r="5" fill="#fff" />
          <circle cx="31" cy="39" r="2.4" fill="#2d3142" />
          <circle cx="51" cy="39" r="2.4" fill="#2d3142" />
          <ellipse cx="40" cy="50" rx="5" ry="3.5" fill="#2d3142" />
          <path d="M28 58 Q40 68 52 58" fill="none" stroke="#2d3142" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {id === "bear" && (
        <>
          <circle cx="22" cy="22" r="10" fill="#a05a2c" />
          <circle cx="58" cy="22" r="10" fill="#a05a2c" />
          <circle cx="22" cy="22" r="5" fill="#f4d6b0" />
          <circle cx="58" cy="22" r="5" fill="#f4d6b0" />
          <circle cx="30" cy="40" r="5" fill="#fff" />
          <circle cx="50" cy="40" r="5" fill="#fff" />
          <circle cx="31" cy="41" r="2.4" fill="#2d3142" />
          <circle cx="51" cy="41" r="2.4" fill="#2d3142" />
          <ellipse cx="40" cy="52" rx="7" ry="5" fill="#f4d6b0" />
          <circle cx="40" cy="50" r="2.4" fill="#2d3142" />
        </>
      )}
      {id === "cat" && (
        <>
          <path d="M16 36 L26 10 L34 32 Z" fill="#c9b6e4" />
          <path d="M64 36 L54 10 L46 32 Z" fill="#c9b6e4" />
          <circle cx="30" cy="40" r="5" fill="#fff" />
          <circle cx="50" cy="40" r="5" fill="#fff" />
          <circle cx="31" cy="41" r="2.4" fill="#2d3142" />
          <circle cx="51" cy="41" r="2.4" fill="#2d3142" />
          <path d="M40 48 L36 54 L40 52 L44 54 Z" fill="#2d3142" />
          <path d="M18 50 H30 M50 50 H62" stroke="#2d3142" strokeWidth="2" />
        </>
      )}
      {id === "dino" && (
        <>
          <path d="M28 18 L34 8 L40 18 L46 8 L52 18" fill="#9ff0c2" />
          <circle cx="30" cy="38" r="5" fill="#fff" />
          <circle cx="48" cy="38" r="5" fill="#fff" />
          <circle cx="31" cy="39" r="2.4" fill="#2d3142" />
          <circle cx="49" cy="39" r="2.4" fill="#2d3142" />
          <path d="M26 56 Q40 66 58 52" fill="none" stroke="#2d3142" strokeWidth="3" strokeLinecap="round" />
          <circle cx="58" cy="50" r="3" fill="#2d3142" />
        </>
      )}
      {id === "star" && (
        <>
          <path
            d="M40 12 L46 30 H64 L50 42 L56 60 L40 48 L24 60 L30 42 L16 30 H34 Z"
            fill="#ffe066"
          />
          <circle cx="34" cy="36" r="3" fill="#2d3142" />
          <circle cx="46" cy="36" r="3" fill="#2d3142" />
          <path d="M32 48 Q40 54 48 48" fill="none" stroke="#2d3142" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {id === "rocket" && (
        <>
          <path d="M40 10 L56 50 H24 Z" fill="#fff" />
          <circle cx="40" cy="32" r="6" fill="#4da8da" />
          <path d="M24 50 L16 66 L32 54 Z" fill="#ffd166" />
          <path d="M56 50 L64 66 L48 54 Z" fill="#ffd166" />
          <path d="M34 50 L40 70 L46 50 Z" fill="#ff7a45" />
        </>
      )}
    </svg>
  );
}
