/**
 * Drawings for the Exam prep unit (from the English exam sheet).
 * Same 200x200 canvas and rounded pastel background as WordArt.
 */

const BG = ["#ffe0c2", "#d9f2ff", "#ffd6e8", "#d6ffc9", "#fff3b0", "#e6d6ff", "#c9fff2", "#ffe9c9"];

function bgFor(id: string): string {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return BG[h % BG.length];
}

const EMOJI: Record<string, string> = {
  "exam-boy": "👦",
  "exam-girl": "👧",
  "exam-father": "👨",
  "exam-mother": "👩",
  "exam-grandfather": "👴",
  "exam-grandmother": "👵",
  "exam-gloves": "🧤",
  "exam-scarf": "🧣",
  "exam-telephone": "📱",
  "exam-today": "📅",
  "exam-trip": "🧳",
  "exam-work": "💻",
  "exam-noisy": "📢",
  "exam-sick": "🤒",
  "exam-book": "📕",
  "exam-airplane": "✈️",
  "exam-bus": "🚌",
  "exam-car": "🚗",
  "exam-bicycle": "🚲",
  "exam-ship": "🚢",
  "exam-train": "🚆",
  "exam-toy": "🧸",
  "exam-afraid": "😨",
  "exam-angry": "😠",
  "exam-happy": "😊",
  "exam-sad": "😢",
  "exam-surprised": "😲",
  "exam-cake": "🍰",
  "exam-candle": "🕯️",
  "exam-gift": "🎁",
  "exam-up": "⬆️",
  "exam-down": "⬇️",
  "exam-flower": "🌼",
  "exam-truck": "🚚",
  "exam-flowerpot": "🪴",
  "exam-clown": "🤡",
  "exam-frog": "🐸",
  "exam-ball": "⚽",
  "exam-tree": "🌳",
  "exam-balloon": "🎈",
  "exam-silly": "🤪",
  "exam-park": "🏞️",
  "exam-think": "🤔",
  "exam-swim": "🏊",
  "exam-world": "🌍",
  "exam-legs": "🦵",
  "exam-sun": "☀️",
  "exam-listen": "👂",
  "exam-quiet": "🤫",
  "exam-look-at": "👀",
  "exam-point-to": "👉",
};

function Kid({
  x,
  y,
  s = 1,
  shirt = "#4da8da",
  mood = "smile",
}: {
  x: number;
  y: number;
  s?: number;
  shirt?: string;
  mood?: "smile" | "sad" | "cold";
}) {
  return (
    <g transform={"translate(" + x + " " + y + ") scale(" + s + ")"}>
      <circle cx="0" cy="-34" r="22" fill="#ffe0bd" />
      <path d="M-22 -38 Q-18 -60 0 -58 Q20 -60 22 -38 Q10 -48 0 -46 Q-12 -48 -22 -38" fill="#6d4c41" />
      <circle cx="-8" cy="-34" r="2.8" fill="#2d3142" />
      <circle cx="8" cy="-34" r="2.8" fill="#2d3142" />
      {mood === "sad" ? (
        <path d="M-8 -22 Q0 -28 8 -22" fill="none" stroke="#2d3142" strokeWidth="2.5" strokeLinecap="round" />
      ) : (
        <path d="M-8 -26 Q0 -19 8 -26" fill="none" stroke="#2d3142" strokeWidth="2.5" strokeLinecap="round" />
      )}
      <path d="M-20 -8 L20 -8 L26 34 L-26 34 Z" fill={shirt} />
    </g>
  );
}

function custom(id: string) {
  switch (id) {
    case "exam-cold":
      return (
        <>
          <Kid x={100} y={118} shirt="#4da8da" mood="cold" />
          <path d="M70 100 Q78 92 86 100" fill="none" stroke="#4da8da" strokeWidth="4" strokeLinecap="round" />
          <path d="M114 100 Q122 92 130 100" fill="none" stroke="#4da8da" strokeWidth="4" strokeLinecap="round" />
          <g stroke="#74c0fc" strokeWidth="4" strokeLinecap="round">
            <path d="M40 50 V86 M25 59 L55 77 M55 59 L25 77" />
            <path d="M160 110 V146 M145 119 L175 137 M175 119 L145 137" />
          </g>
        </>
      );
    case "exam-outside":
      return (
        <>
          <rect x="0" y="0" width="200" height="200" rx="36" fill="#bfe6ff" />
          <circle cx="158" cy="46" r="18" fill="#ffd43b" />
          <rect x="0" y="140" width="200" height="60" fill="#8ce99a" />
          <path d="M52 150 V104 L100 66 L148 104 V150 Z" fill="#fff4d6" stroke="#c77d4a" strokeWidth="5" />
          <rect x="88" y="116" width="24" height="34" rx="3" fill="#c77d4a" />
          <circle cx="34" cy="118" r="20" fill="#51cf66" />
          <rect x="30" y="128" width="8" height="24" fill="#8d6e63" />
        </>
      );
    case "exam-far-away":
      return (
        <>
          <rect x="0" y="0" width="200" height="200" rx="36" fill="#cdeeff" />
          <path d="M0 120 Q60 80 120 118 T200 110 V200 H0 Z" fill="#8ce99a" />
          <circle cx="44" cy="150" r="16" fill="#ff922b" />
          <rect x="36" y="160" width="16" height="26" fill="#ff922b" />
          <path d="M30 40 L70 30 L74 42 L34 52 Z" fill="#5c7cfa" />
          <circle cx="168" cy="62" r="9" fill="#e76f51" />
          <path d="M168 71 L162 86 H174 Z" fill="#e76f51" />
        </>
      );
    case "exam-floor":
      return (
        <>
          <path d="M20 60 H180 L170 170 H30 Z" fill="#d9a066" stroke="#a4713f" strokeWidth="4" />
          <path d="M28 88 H172 M30 116 H170 M32 144 H168" stroke="#a4713f" strokeWidth="3" />
          <path d="M80 60 L74 170 M130 60 L136 170" stroke="#a4713f" strokeWidth="3" />
        </>
      );
    case "exam-roof":
      return (
        <>
          <rect x="50" y="96" width="100" height="70" fill="#fff4d6" stroke="#c77d4a" strokeWidth="4" />
          <path d="M34 100 L100 40 L166 100 Z" fill="#e03131" stroke="#a61e1e" strokeWidth="4" />
          <rect x="86" y="124" width="28" height="42" fill="#c77d4a" />
          <path d="M100 16 V34 M92 26 L100 36 L108 26" stroke="#e03131" strokeWidth="5" fill="none" strokeLinecap="round" />
        </>
      );
    case "exam-hug":
      return (
        <>
          <Kid x={72} y={120} s={0.9} shirt="#ff8fab" />
          <Kid x={128} y={120} s={0.9} shirt="#4da8da" />
          <path d="M60 116 Q100 100 140 116" fill="none" stroke="#ffe0bd" strokeWidth="12" strokeLinecap="round" />
          <text x="100" y="50" textAnchor="middle" fontSize="34">❤️</text>
        </>
      );
    case "exam-pet":
      return (
        <>
          <text x="62" y="128" textAnchor="middle" fontSize="70">🐶</text>
          <text x="136" y="128" textAnchor="middle" fontSize="66">🐱</text>
          <text x="100" y="176" textAnchor="middle" fontSize="34">❤️</text>
        </>
      );
    case "exam-birthday":
      return (
        <>
          <rect x="44" y="110" width="112" height="56" rx="8" fill="#ffd6e8" stroke="#f783ac" strokeWidth="4" />
          <path d="M44 122 Q58 136 72 122 Q86 136 100 122 Q114 136 128 122 Q142 136 156 122" fill="none" stroke="#fff" strokeWidth="6" />
          <rect x="94" y="70" width="12" height="40" rx="3" fill="#ffd43b" />
          <path d="M100 50 Q92 62 100 70 Q108 62 100 50" fill="#ff922b" />
          <text x="46" y="70" textAnchor="middle" fontSize="30">🎈</text>
          <text x="154" y="70" textAnchor="middle" fontSize="30">🎈</text>
        </>
      );
    case "exam-poster":
      return (
        <>
          <rect x="40" y="30" width="120" height="146" rx="6" fill="#fff" stroke="#5c7cfa" strokeWidth="5" />
          <rect x="52" y="42" width="96" height="70" rx="4" fill="#bfe6ff" />
          <circle cx="124" cy="62" r="10" fill="#ffd43b" />
          <path d="M52 104 L80 72 L100 94 L116 82 L148 112 H52 Z" fill="#51cf66" />
          <rect x="58" y="124" width="84" height="10" rx="4" fill="#ff8fab" />
          <rect x="68" y="144" width="64" height="8" rx="4" fill="#adb5bd" />
        </>
      );
    case "exam-small":
      return (
        <>
          <circle cx="64" cy="124" r="20" fill="#ffd43b" stroke="#f59f00" strokeWidth="4" />
          <circle cx="58" cy="118" r="3" fill="#2d3142" />
          <circle cx="70" cy="118" r="3" fill="#2d3142" />
          <circle cx="136" cy="108" r="50" fill="#ffe066" stroke="#f59f00" strokeWidth="4" opacity="0.45" />
        </>
      );
    case "exam-big":
      return (
        <>
          <circle cx="116" cy="106" r="58" fill="#ffd43b" stroke="#f59f00" strokeWidth="5" />
          <circle cx="98" cy="94" r="6" fill="#2d3142" />
          <circle cx="134" cy="94" r="6" fill="#2d3142" />
          <path d="M96 118 Q116 136 136 118" fill="none" stroke="#2d3142" strokeWidth="5" strokeLinecap="round" />
          <circle cx="44" cy="140" r="16" fill="#ffe066" stroke="#f59f00" strokeWidth="3" opacity="0.5" />
        </>
      );
    case "exam-jump-rope":
      return (
        <>
          <path d="M50 40 Q100 190 150 40" fill="none" stroke="#5c7cfa" strokeWidth="7" strokeLinecap="round" />
          <rect x="36" y="22" width="18" height="44" rx="8" fill="#e03131" transform="rotate(-20 45 44)" />
          <rect x="146" y="22" width="18" height="44" rx="8" fill="#e03131" transform="rotate(20 155 44)" />
        </>
      );
    case "exam-under":
      return (
        <>
          <rect x="30" y="60" width="140" height="14" rx="4" fill="#c77d4a" />
          <rect x="38" y="74" width="12" height="100" fill="#a4713f" />
          <rect x="150" y="74" width="12" height="100" fill="#a4713f" />
          <Kid x={100} y={146} s={0.75} shirt="#e03131" />
        </>
      );
    case "exam-in":
      return (
        <>
          <path d="M40 90 H160 L150 176 H50 Z" fill="#d9a066" stroke="#a4713f" strokeWidth="5" />
          <path d="M36 70 H164 V92 H36 Z" fill="#e7b77f" stroke="#a4713f" strokeWidth="4" />
          <Kid x={100} y={86} s={0.8} shirt="#ff8fab" />
          <path d="M40 96 H160 L150 176 H50 Z" fill="#d9a066" stroke="#a4713f" strokeWidth="5" />
        </>
      );
    case "exam-near":
      return (
        <>
          <Kid x={70} y={124} s={0.95} shirt="#e03131" />
          <rect x="118" y="96" width="50" height="10" rx="3" fill="#8fb8e8" />
          <rect x="122" y="106" width="7" height="64" fill="#6f97c9" />
          <rect x="157" y="106" width="7" height="64" fill="#6f97c9" />
          <rect x="156" y="52" width="8" height="46" fill="#6f97c9" />
          <rect x="120" y="50" width="44" height="30" rx="4" fill="#8fb8e8" />
        </>
      );
    case "exam-on":
      return (
        <>
          <rect x="30" y="130" width="140" height="14" rx="4" fill="#c77d4a" />
          <rect x="40" y="144" width="12" height="40" fill="#a4713f" />
          <rect x="148" y="144" width="12" height="40" fill="#a4713f" />
          <Kid x={100} y={96} s={0.85} shirt="#e03131" />
        </>
      );
    case "exam-laundry-room":
      return (
        <>
          <rect x="30" y="36" width="90" height="130" rx="10" fill="#f8f9fa" stroke="#868e96" strokeWidth="5" />
          <circle cx="75" cy="112" r="32" fill="#a5d8ff" stroke="#4dabf7" strokeWidth="5" />
          <path d="M50 112 Q62 100 75 112 T100 112" fill="none" stroke="#fff" strokeWidth="4" />
          <circle cx="46" cy="54" r="5" fill="#fa5252" />
          <rect x="132" y="60" width="40" height="30" rx="4" fill="#ffd6e8" />
          <rect x="136" y="96" width="36" height="26" rx="4" fill="#b2f2bb" />
          <path d="M126 140 H180" stroke="#868e96" strokeWidth="4" />
          <path d="M136 140 V160 M166 140 V162" stroke="#ffd43b" strokeWidth="8" />
        </>
      );
    case "exam-living-room":
      return (
        <>
          <rect x="28" y="96" width="144" height="62" rx="14" fill="#e8590c" />
          <rect x="20" y="86" width="26" height="72" rx="10" fill="#d9480f" />
          <rect x="154" y="86" width="26" height="72" rx="10" fill="#d9480f" />
          <rect x="46" y="70" width="50" height="40" rx="8" fill="#ff922b" />
          <rect x="104" y="70" width="50" height="40" rx="8" fill="#ff922b" />
          <rect x="76" y="164" width="48" height="10" rx="3" fill="#8d6e63" />
          <rect x="120" y="30" width="52" height="34" rx="4" fill="#2d3142" />
          <rect x="126" y="36" width="40" height="22" fill="#74c0fc" />
        </>
      );
    case "exam-washing-machine":
      return (
        <>
          <rect x="44" y="28" width="112" height="150" rx="12" fill="#f1f3f5" stroke="#868e96" strokeWidth="5" />
          <rect x="44" y="28" width="112" height="30" rx="10" fill="#dee2e6" />
          <circle cx="62" cy="43" r="6" fill="#fa5252" />
          <circle cx="100" cy="112" r="40" fill="#a5d8ff" stroke="#4dabf7" strokeWidth="6" />
          <path d="M68 114 Q84 100 100 114 T132 114" fill="none" stroke="#fff" strokeWidth="5" />
        </>
      );
    case "exam-toaster":
      return (
        <>
          <rect x="82" y="40" width="18" height="50" rx="4" fill="#e7c07b" stroke="#c49a5a" strokeWidth="3" transform="rotate(-8 91 65)" />
          <rect x="106" y="38" width="18" height="52" rx="4" fill="#e7c07b" stroke="#c49a5a" strokeWidth="3" transform="rotate(6 115 64)" />
          <rect x="40" y="84" width="120" height="80" rx="18" fill="#ced4da" stroke="#868e96" strokeWidth="5" />
          <rect x="160" y="104" width="10" height="30" rx="4" fill="#495057" />
          <circle cx="66" cy="140" r="6" fill="#fa5252" />
        </>
      );
    case "exam-pillow":
      return (
        <>
          <rect x="24" y="58" width="152" height="90" rx="34" fill="#ffffff" stroke="#748ffc" strokeWidth="6" />
          <path d="M44 80 Q36 103 44 126 M156 80 Q164 103 156 126" fill="none" stroke="#bac8ff" strokeWidth="5" strokeLinecap="round" />
          <path d="M70 118 Q100 130 130 118" fill="none" stroke="#dbe4ff" strokeWidth="6" strokeLinecap="round" />
        </>
      );
    case "exam-picnic":
      return (
        <>
          <path d="M24 110 L176 110 L190 176 L10 176 Z" fill="#ff6b6b" />
          <path d="M24 110 L176 110 L190 176 L10 176 Z" fill="url(#none)" />
          <path d="M60 110 L52 176 M100 110 L100 176 M140 110 L148 176 M16 144 H184" stroke="#fff" strokeWidth="6" opacity="0.8" />
          <path d="M70 108 V70 Q100 36 130 70 V108" fill="none" stroke="#a4713f" strokeWidth="6" />
          <rect x="62" y="84" width="76" height="30" rx="6" fill="#d9a066" stroke="#a4713f" strokeWidth="4" />
          <circle cx="150" cy="92" r="12" fill="#e03131" />
        </>
      );
    case "exam-fall":
      return (
        <>
          <rect x="0" y="160" width="200" height="40" fill="#adb5bd" />
          <g transform="rotate(-60 100 110)">
            <Kid x={100} y={120} s={0.95} shirt="#fab005" mood="sad" />
          </g>
          <path d="M150 40 L160 60 L150 70" stroke="#868e96" strokeWidth="4" fill="none" />
        </>
      );
    case "exam-leave":
      return (
        <>
          <rect x="110" y="34" width="60" height="140" rx="4" fill="#c77d4a" />
          <rect x="120" y="44" width="40" height="130" fill="#e7b77f" />
          <circle cx="150" cy="110" r="4" fill="#5c3a1e" />
          <Kid x={62} y={120} s={0.9} shirt="#4dabf7" />
          <path d="M30 170 H90" stroke="#868e96" strokeWidth="4" strokeDasharray="8 6" />
          <path d="M84 60 H60 M68 50 L56 60 L68 70" stroke="#5c7cfa" strokeWidth="5" fill="none" strokeLinecap="round" />
        </>
      );
    case "exam-beautiful":
      return (
        <>
          <rect x="0" y="0" width="200" height="200" rx="36" fill="#cdeeff" />
          <circle cx="40" cy="40" r="16" fill="#ffd43b" />
          <path d="M40 80 Q100 20 160 80" fill="none" stroke="#fa5252" strokeWidth="7" />
          <path d="M48 88 Q100 34 152 88" fill="none" stroke="#fab005" strokeWidth="7" />
          <path d="M56 96 Q100 48 144 96" fill="none" stroke="#51cf66" strokeWidth="7" />
          <path d="M0 140 Q50 120 100 140 T200 140 V200 H0 Z" fill="#8ce99a" />
          <text x="60" y="170" textAnchor="middle" fontSize="30">🌸</text>
          <text x="140" y="172" textAnchor="middle" fontSize="30">🌷</text>
        </>
      );
    case "exam-sky":
      return (
        <>
          <rect x="0" y="0" width="200" height="200" rx="36" fill="#a5d8ff" />
          <circle cx="156" cy="46" r="20" fill="#ffd43b" />
          <g fill="#fff">
            <ellipse cx="70" cy="110" rx="40" ry="22" />
            <circle cx="52" cy="100" r="18" />
            <circle cx="84" cy="94" r="24" />
            <ellipse cx="140" cy="150" rx="30" ry="16" />
          </g>
        </>
      );
    case "exam-stand-up":
      return (
        <>
          <rect x="60" y="150" width="60" height="10" rx="3" fill="#8fb8e8" />
          <rect x="64" y="160" width="7" height="26" fill="#6f97c9" />
          <rect x="110" y="160" width="7" height="26" fill="#6f97c9" />
          <Kid x={96} y={112} s={1} shirt="#e64980" />
          <rect x="84" y="146" width="10" height="36" fill="#2d3142" />
          <rect x="100" y="146" width="10" height="36" fill="#2d3142" />
          <path d="M160 120 V50 M146 66 L160 48 L174 66" stroke="#51cf66" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case "exam-sit-down":
      return (
        <>
          <rect x="70" y="120" width="64" height="10" rx="3" fill="#8fb8e8" />
          <rect x="124" y="70" width="9" height="52" fill="#6f97c9" />
          <rect x="74" y="130" width="8" height="56" fill="#6f97c9" />
          <rect x="122" y="130" width="8" height="56" fill="#6f97c9" />
          <Kid x={100} y={86} s={0.95} shirt="#e64980" />
          <path d="M84 118 H124 V128 H70 V150 H60 V118" fill="#2d3142" />
          <path d="M40 50 V120 M28 106 L40 122 L52 106" stroke="#fa5252" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    default:
      return null;
  }
}

export function hasExamArt(id: string): boolean {
  return id.startsWith("exam-");
}

export function ExamArt({ wordId }: { wordId: string }) {
  const emoji = EMOJI[wordId];
  return (
    <svg viewBox="0 0 200 200" className="word-art" aria-hidden>
      <rect width="200" height="200" rx="36" fill={bgFor(wordId)} />
      {emoji ? (
        <text
          x="100"
          y="104"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="112"
          fontFamily="'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif"
        >
          {emoji}
        </text>
      ) : (
        custom(wordId)
      )}
    </svg>
  );
}
