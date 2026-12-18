import { ExamArt, hasExamArt } from "./ExamArt";

type Props = { wordId: string; className?: string };

function Face({
  x,
  y,
  s = 1,
}: {
  x: number;
  y: number;
  s?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="0" r="28" fill="#ffe0bd" />
      <circle cx="-9" cy="-4" r="3.2" fill="#2d3142" />
      <circle cx="9" cy="-4" r="3.2" fill="#2d3142" />
      <path
        d="M-10 10 Q0 18 10 10"
        fill="none"
        stroke="#2d3142"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  );
}


const ART_ALIAS: Record<string, string> = {
  "this-is-my-house": "house",
  "i-am-in-the-kitchen": "kitchen",
  "where-is-my-bag": "bag",
  "i-put-on-my-shoes": "shoes",
  "good-morning-mom": "good-morning",
  "i-wash-my-hands": "hands",
  "lets-go-now": "lets-go",
  "i-like-my-bed": "bed",
  "the-door-is-open": "door",
  "i-see-my-shoes": "shoes",
  "please-open-the-door": "door",
  "i-want-my-hat": "hat",
  "come-here-dad": "dad",
  "i-am-hungry-lets-eat": "i-am-hungry",
  "my-socks-are-red": "socks",
  "sit-on-the-chair": "chair",
  "i-can-jump-in-my-room": "jump",
  "where-is-the-bathroom": "bathroom",
  "this-is-my-bedroom": "bedroom",
  "eat-breakfast": "breakfast",
  "chat-home-1": "good-morning",
  "chat-home-2": "shirt",
  "chat-home-3": "bag",
  "chat-home-4": "hands",
  "chat-home-5": "breakfast",
  "chat-home-6": "lets-go",
  "chat-home-7": "thank-you",
  "i-see-it": "i-see",
  "in-the-kitchen": "kitchen",
  "yes-please": "yes",
};

function resolveArtId(id: string): string {
  return ART_ALIAS[id] ?? id;
}

export function WordArt({ wordId, className }: Props) {
  const id = resolveArtId(wordId);
  if (hasExamArt(id)) return <ExamArt wordId={id} />;
  return (
    <svg viewBox="0 0 200 200" className={className ?? "word-art"} aria-hidden>
      <rect width="200" height="200" rx="36" fill={bg(id)} />
      {inner(id)}
    </svg>
  );
}

function bg(id: string): string {
  const map: Record<string, string> = {
    hello: "#ffe0c2",
    hi: "#ffd6e8",
    "my-name-is": "#d9f2ff",
    yes: "#c9f5d9",
    no: "#ffd0d0",
    please: "#f3e0ff",
    "thank-you": "#ffe9c2",
    goodbye: "#dce8ff",
    "good-morning": "#fff3b0",
    "how-are-you": "#e0fff6",
    one: "#ffd6c9",
    two: "#c9e4ff",
    three: "#d6ffc9",
    four: "#ffe9c9",
    five: "#e6d6ff",
    six: "#c9fff2",
    seven: "#ffd6ea",
    eight: "#d6f0ff",
    nine: "#fff0c9",
    ten: "#e0ffd6",
    red: "#ff6b6b",
    blue: "#4da8da",
    yellow: "#ffe066",
    green: "#51cf66",
    orange: "#ff922b",
    purple: "#845ef7",
    pink: "#f783ac",
    black: "#2d3142",
    white: "#f4f1ea",
    brown: "#8d6e63",
    cat: "#ffe0b8",
    dog: "#e8d5c4",
    bird: "#c9ecff",
    fish: "#bde6ff",
    rabbit: "#ffe6f0",
    elephant: "#d9dde8",
    lion: "#ffe3a3",
    monkey: "#efd3b6",
    duck: "#fff3b0",
    horse: "#e6d2b5",
    mom: "#ffd6e7",
    dad: "#cfe4ff",
    brother: "#d4f5e9",
    sister: "#ffe0f0",
    baby: "#fff0d6",
    grandma: "#f3e0ff",
    grandpa: "#e0e7ff",
    family: "#ffe8d6",
    me: "#d9fff2",
    friend: "#e0f0ff",
    apple: "#ffd6d6",
    banana: "#fff4c2",
    bread: "#f3e0c4",
    milk: "#eef4ff",
    water: "#d4eeff",
    cookie: "#f3d9b8",
    pizza: "#ffe0c2",
    egg: "#fff6d6",
    cheese: "#ffe9a8",
    juice: "#ffd9c2",
    head: "#ffe8d0",
    eyes: "#d6eeff",
    nose: "#ffe0d6",
    mouth: "#ffd6e0",
    ears: "#f0e0ff",
    hands: "#ffe9c9",
    feet: "#e0f5e6",
    tummy: "#fff0cc",
    hair: "#efe0c8",
    arms: "#d6f0ff",
    run: "#d6ffe8",
    jump: "#e0ddff",
    eat: "#ffe8c9",
    sleep: "#dce4ff",
    play: "#fff0c2",
    sit: "#e8f5d0",
    stand: "#d9f2ff",
    walk: "#e6ffd9",
    drink: "#d6f3ff",
    clap: "#ffe0f0",
    "i-like": "#ffd6ea",
    "i-see": "#d6ecff",
    "i-am-happy": "#fff3b0",
    "this-is": "#e0ffe8",
    "i-want": "#ffe0c9",
    "i-can": "#e0ddff",
    "lets-go": "#c9f5e8",
    "come-here": "#ffe0d6",
    "i-am-hungry": "#ffe8c2",
    "good-night": "#1d2a58",
    house: "#ffd8b8",
    room: "#e8f4ff",
    kitchen: "#ffe0c2",
    bathroom: "#d6f3ff",
    bedroom: "#e0ddff",
    door: "#efd3b6",
    window: "#c9ecff",
    bed: "#dce4ff",
    table: "#f3e0c4",
    chair: "#e8f5d0",
    sofa: "#f3e0ff",
    shirt: "#cfe4ff",
    pants: "#d4f5e9",
    shoes: "#e8d5c4",
    socks: "#ffd6ea",
    hat: "#fff3b0",
    coat: "#d9dde8",
    bag: "#ffe0c2",
    dress: "#ffe0f0",
    pajamas: "#dce4ff",
    shorts: "#d6ffe8",
    "wake-up": "#fff3b0",
    wash: "#d4eeff",
    brush: "#e0fff6",
    toothbrush: "#d6f3ff",
    soap: "#e0f0ff",
    towel: "#ffe9c2",
    comb: "#efe0c8",
    "get-dressed": "#cfe4ff",
    breakfast: "#ffe8c2",
    "i-am-sleepy": "#dce4ff",
    "i-dont-know": "#e0f0ff",
  };
  return map[id] ?? "#ffe8d6";
}

function numeral(n: string, fill: string) {
  return (
    <text
      x="100"
      y="128"
      textAnchor="middle"
      fontFamily="Fredoka, sans-serif"
      fontSize="92"
      fontWeight="700"
      fill={fill}
    >
      {n}
    </text>
  );
}

function colorBlob(fill: string, stroke?: string) {
  return (
    <>
      <circle cx="100" cy="96" r="58" fill={fill} stroke={stroke} strokeWidth={stroke ? 4 : 0} />
      <circle cx="82" cy="84" r="7" fill={fill === "#2d3142" ? "#fff" : "#2d3142"} />
      <circle cx="118" cy="84" r="7" fill={fill === "#2d3142" ? "#fff" : "#2d3142"} />
      <path
        d="M78 112 Q100 128 122 112"
        fill="none"
        stroke={fill === "#2d3142" ? "#fff" : "#2d3142"}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </>
  );
}

function inner(id: string) {
  switch (id) {
    case "hello":
      return (
        <>
          <Face x={78} y={108} />
          <path
            d="M118 96 Q128 70 148 62 Q138 88 142 108 Q136 92 118 96"
            fill="#ffe0bd"
            stroke="#2d3142"
            strokeWidth="3"
          />
          <path d="M148 54 Q162 40 170 58" fill="none" stroke="#ff7a45" strokeWidth="5" strokeLinecap="round" />
          <path d="M158 48 Q172 38 176 54" fill="none" stroke="#ff7a45" strokeWidth="5" strokeLinecap="round" />
        </>
      );
    case "hi":
      return (
        <>
          <ellipse cx="100" cy="128" rx="38" ry="42" fill="#ffe0bd" stroke="#2d3142" strokeWidth="3" />
          <rect x="88" y="70" width="16" height="58" rx="8" fill="#ffe0bd" stroke="#2d3142" strokeWidth="3" />
          <rect x="108" y="62" width="14" height="54" rx="7" fill="#ffe0bd" stroke="#2d3142" strokeWidth="3" transform="rotate(-18 115 89)" />
          <rect x="70" y="78" width="14" height="48" rx="7" fill="#ffe0bd" stroke="#2d3142" strokeWidth="3" transform="rotate(16 77 102)" />
          <rect x="122" y="78" width="13" height="40" rx="7" fill="#ffe0bd" stroke="#2d3142" strokeWidth="3" transform="rotate(-32 128 98)" />
        </>
      );
    case "my-name-is":
      return (
        <>
          <rect x="36" y="58" width="128" height="92" rx="16" fill="#fff" stroke="#2d3142" strokeWidth="4" />
          <rect x="36" y="58" width="128" height="28" rx="16" fill="#4da8da" />
          <rect x="36" y="72" width="128" height="14" fill="#4da8da" />
          <text x="100" y="128" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontSize="34" fontWeight="700" fill="#2d3142">
            TOM
          </text>
        </>
      );
    case "yes":
      return (
        <path d="M48 104 L86 142 L156 62" fill="none" stroke="#2b8a3e" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
      );
    case "no":
      return (
        <>
          <path d="M58 58 L142 142" stroke="#c92a2a" strokeWidth="16" strokeLinecap="round" />
          <path d="M142 58 L58 142" stroke="#c92a2a" strokeWidth="16" strokeLinecap="round" />
        </>
      );
    case "please":
      return (
        <>
          <ellipse cx="78" cy="118" rx="22" ry="30" fill="#ffe0bd" stroke="#2d3142" strokeWidth="3" transform="rotate(-18 78 118)" />
          <ellipse cx="122" cy="118" rx="22" ry="30" fill="#ffe0bd" stroke="#2d3142" strokeWidth="3" transform="rotate(18 122 118)" />
          <path d="M88 92 Q100 78 112 92" fill="none" stroke="#2d3142" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case "thank-you":
      return (
        <>
          <path d="M100 158 L42 100 Q28 72 54 58 Q78 48 100 78 Q122 48 146 58 Q172 72 158 100 Z" fill="#ff6b9d" />
          <Face x={100} y={108} s={0.72} />
        </>
      );
    case "goodbye":
      return (
        <>
          <rect x="28" y="40" width="88" height="128" rx="8" fill="#6d4c41" />
          <rect x="40" y="52" width="64" height="116" rx="4" fill="#ffe0c2" />
          <circle cx="92" cy="112" r="5" fill="#d4a017" />
          <Face x={148} y={96} s={0.78} />
          <path d="M168 78 Q190 52 184 96" fill="none" stroke="#ffe0bd" strokeWidth="12" strokeLinecap="round" />
          <path d="M70 168 L70 40" stroke="#5d4037" strokeWidth="6" />
        </>
      );
    case "good-morning":
      return (
        <>
          <circle cx="100" cy="100" r="40" fill="#ffd43b" />
          <g stroke="#ffd43b" strokeWidth="8" strokeLinecap="round">
            <path d="M100 28 V16" />
            <path d="M100 184 V172" />
            <path d="M28 100 H16" />
            <path d="M184 100 H172" />
            <path d="M48 48 L38 38" />
            <path d="M152 152 L162 162" />
            <path d="M152 48 L162 38" />
            <path d="M48 152 L38 162" />
          </g>
        </>
      );
    case "how-are-you":
      return (
        <>
          <Face x={64} y={108} s={0.9} />
          <text x="148" y="92" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontSize="72" fontWeight="700" fill="#4da8da">
            ?
          </text>
        </>
      );
    case "one":
      return numeral("1", "#ff7a45");
    case "two":
      return numeral("2", "#4da8da");
    case "three":
      return numeral("3", "#2f9e44");
    case "four":
      return numeral("4", "#f59f00");
    case "five":
      return numeral("5", "#7048e8");
    case "six":
      return numeral("6", "#0ca678");
    case "seven":
      return numeral("7", "#e64980");
    case "eight":
      return numeral("8", "#1c7ed6");
    case "nine":
      return numeral("9", "#d9480f");
    case "ten":
      return numeral("10", "#2b8a3e");
    case "red":
      return colorBlob("#fa5252");
    case "blue":
      return colorBlob("#339af0");
    case "yellow":
      return colorBlob("#ffd43b");
    case "green":
      return colorBlob("#40c057");
    case "orange":
      return colorBlob("#ff922b");
    case "purple":
      return colorBlob("#7950f2");
    case "pink":
      return colorBlob("#f06595");
    case "black":
      return colorBlob("#2d3142");
    case "white":
      return colorBlob("#ffffff", "#2d3142");
    case "brown":
      return colorBlob("#8d6e63");
    case "cat":
      return (
        <>
          <path d="M58 86 L70 42 L92 78" fill="#f4a261" />
          <path d="M142 86 L130 42 L108 78" fill="#f4a261" />
          <ellipse cx="100" cy="112" rx="48" ry="40" fill="#f4a261" />
          <circle cx="84" cy="104" r="6" fill="#2d3142" />
          <circle cx="116" cy="104" r="6" fill="#2d3142" />
          <path d="M100 114 L92 124 L100 120 L108 124 Z" fill="#e76f51" />
        </>
      );
    case "dog":
      return (
        <>
          <ellipse cx="100" cy="114" rx="50" ry="38" fill="#c47a3a" />
          <ellipse cx="58" cy="100" rx="16" ry="24" fill="#a05a2c" />
          <ellipse cx="142" cy="100" rx="16" ry="24" fill="#a05a2c" />
          <circle cx="86" cy="108" r="6" fill="#2d3142" />
          <circle cx="114" cy="108" r="6" fill="#2d3142" />
          <ellipse cx="100" cy="128" rx="10" ry="7" fill="#f4d6b0" />
        </>
      );
    case "bird":
      return (
        <>
          <ellipse cx="100" cy="110" rx="46" ry="32" fill="#4da8da" />
          <circle cx="138" cy="86" r="22" fill="#4da8da" />
          <circle cx="146" cy="82" r="4" fill="#2d3142" />
          <path d="M156 88 L178 92 L156 100 Z" fill="#ff922b" />
          <path d="M70 110 Q40 70 88 92" fill="#1c7ed6" />
        </>
      );
    case "fish":
      return (
        <>
          <ellipse cx="108" cy="100" rx="50" ry="28" fill="#22b8cf" />
          <path d="M58 100 L28 72 L28 128 Z" fill="#1a9bb0" />
          <circle cx="136" cy="92" r="6" fill="#fff" />
          <circle cx="138" cy="92" r="3" fill="#2d3142" />
        </>
      );
    case "rabbit":
      return (
        <>
          <ellipse cx="82" cy="60" rx="12" ry="36" fill="#fff" />
          <ellipse cx="118" cy="60" rx="12" ry="36" fill="#fff" />
          <ellipse cx="82" cy="64" rx="6" ry="24" fill="#ffc9de" />
          <ellipse cx="118" cy="64" rx="6" ry="24" fill="#ffc9de" />
          <circle cx="100" cy="118" r="38" fill="#fff" />
          <circle cx="88" cy="114" r="5" fill="#2d3142" />
          <circle cx="112" cy="114" r="5" fill="#2d3142" />
          <ellipse cx="100" cy="128" rx="6" ry="4" fill="#ff8fab" />
        </>
      );
    case "elephant":
      return (
        <>
          <circle cx="108" cy="100" r="44" fill="#9aa3b5" />
          <circle cx="78" cy="62" r="14" fill="#9aa3b5" />
          <circle cx="132" cy="62" r="14" fill="#9aa3b5" />
          <path d="M128 118 Q168 150 122 158" fill="none" stroke="#9aa3b5" strokeWidth="16" strokeLinecap="round" />
          <circle cx="92" cy="100" r="5" fill="#2d3142" />
          <circle cx="120" cy="100" r="5" fill="#2d3142" />
        </>
      );
    case "lion":
      return (
        <>
          <circle cx="100" cy="100" r="62" fill="#f59f00" />
          <circle cx="100" cy="100" r="38" fill="#ffe3a3" />
          <circle cx="86" cy="96" r="5" fill="#2d3142" />
          <circle cx="114" cy="96" r="5" fill="#2d3142" />
          <ellipse cx="100" cy="114" rx="8" ry="6" fill="#e67700" />
        </>
      );
    case "monkey":
      return (
        <>
          <circle cx="100" cy="108" r="42" fill="#c47a3a" />
          <ellipse cx="100" cy="118" rx="28" ry="22" fill="#f4d6b0" />
          <circle cx="62" cy="88" r="16" fill="#f4d6b0" />
          <circle cx="138" cy="88" r="16" fill="#f4d6b0" />
          <circle cx="86" cy="104" r="5" fill="#2d3142" />
          <circle cx="114" cy="104" r="5" fill="#2d3142" />
        </>
      );
    case "duck":
      return (
        <>
          <ellipse cx="96" cy="120" rx="50" ry="28" fill="#ffd43b" />
          <circle cx="132" cy="86" r="24" fill="#ffd43b" />
          <path d="M148 88 L178 96 L148 108 Z" fill="#ff922b" />
          <circle cx="140" cy="80" r="4" fill="#2d3142" />
        </>
      );
    case "horse":
      return (
        <>
          <ellipse cx="90" cy="120" rx="48" ry="30" fill="#8d6e63" />
          <path d="M120 110 L160 70 L168 92 L138 122" fill="#8d6e63" />
          <path d="M152 64 Q176 44 168 78" fill="#5d4037" />
          <circle cx="154" cy="82" r="4" fill="#2d3142" />
        </>
      );
    case "mom":
      return (
        <>
          <circle cx="100" cy="86" r="32" fill="#ffe0bd" />
          <path d="M68 80 Q100 20 132 80" fill="#6d4c41" />
          <path d="M62 150 Q100 120 138 150" fill="#ff8fab" />
          <circle cx="90" cy="86" r="4" fill="#2d3142" />
          <circle cx="110" cy="86" r="4" fill="#2d3142" />
        </>
      );
    case "dad":
      return (
        <>
          <circle cx="100" cy="86" r="32" fill="#ffe0bd" />
          <rect x="70" y="56" width="60" height="16" rx="6" fill="#2d3142" />
          <path d="M62 150 Q100 118 138 150" fill="#4da8da" />
          <circle cx="90" cy="90" r="4" fill="#2d3142" />
          <circle cx="110" cy="90" r="4" fill="#2d3142" />
        </>
      );
    case "brother":
      return (
        <>
          <circle cx="100" cy="90" r="28" fill="#ffe0bd" />
          <path d="M70 160 Q100 128 130 160" fill="#2ec4b6" />
          <circle cx="90" cy="90" r="3.5" fill="#2d3142" />
          <circle cx="110" cy="90" r="3.5" fill="#2d3142" />
        </>
      );
    case "sister":
      return (
        <>
          <circle cx="100" cy="90" r="28" fill="#ffe0bd" />
          <path d="M72 78 Q100 40 128 78" fill="#f783ac" />
          <path d="M70 160 Q100 128 130 160" fill="#845ef7" />
          <circle cx="90" cy="90" r="3.5" fill="#2d3142" />
          <circle cx="110" cy="90" r="3.5" fill="#2d3142" />
        </>
      );
    case "baby":
      return (
        <>
          <circle cx="100" cy="108" r="40" fill="#ffe0bd" />
          <circle cx="86" cy="104" r="5" fill="#2d3142" />
          <circle cx="114" cy="104" r="5" fill="#2d3142" />
          <circle cx="100" cy="124" r="6" fill="#ff8fab" />
        </>
      );
    case "grandma":
      return (
        <>
          <circle cx="100" cy="90" r="32" fill="#ffe0bd" />
          <path d="M68 82 Q100 28 132 82" fill="#dee2e6" />
          <circle cx="88" cy="92" r="8" fill="none" stroke="#2d3142" strokeWidth="3" />
          <circle cx="112" cy="92" r="8" fill="none" stroke="#2d3142" strokeWidth="3" />
          <path d="M96 92 H104" stroke="#2d3142" strokeWidth="3" />
        </>
      );
    case "grandpa":
      return (
        <>
          <circle cx="100" cy="90" r="32" fill="#ffe0bd" />
          <path d="M70 70 H130" stroke="#adb5bd" strokeWidth="10" strokeLinecap="round" />
          <path d="M84 118 Q100 128 116 118" fill="#ced4da" />
          <circle cx="90" cy="90" r="4" fill="#2d3142" />
          <circle cx="110" cy="90" r="4" fill="#2d3142" />
        </>
      );
    case "family":
      return (
        <>
          <circle cx="70" cy="92" r="22" fill="#ffe0bd" />
          <circle cx="130" cy="88" r="24" fill="#ffe0bd" />
          <circle cx="100" cy="128" r="18" fill="#ffe0bd" />
        </>
      );
    case "me":
      return <Face x={100} y={104} s={1.15} />;
    case "friend":
      return (
        <>
          <Face x={72} y={108} s={0.85} />
          <Face x={128} y={108} s={0.85} />
          <path d="M90 140 H110" stroke="#ff7a45" strokeWidth="8" strokeLinecap="round" />
        </>
      );
    case "apple":
      return (
        <>
          <path d="M100 60 C58 62 52 128 100 158 C148 128 142 62 100 60" fill="#fa5252" />
          <path d="M100 60 Q118 36 132 48" fill="none" stroke="#2f9e44" strokeWidth="8" strokeLinecap="round" />
        </>
      );
    case "banana":
      return (
        <path d="M52 60 Q40 120 86 160 Q150 150 160 84 Q110 120 52 60" fill="#ffd43b" stroke="#f59f00" strokeWidth="4" />
      );
    case "bread":
      return (
        <>
          <ellipse cx="100" cy="108" rx="62" ry="38" fill="#e7c07b" />
          <ellipse cx="100" cy="100" rx="52" ry="26" fill="#f3e0c4" />
        </>
      );
    case "milk":
      return (
        <>
          <rect x="70" y="48" width="60" height="108" rx="12" fill="#fff" stroke="#4da8da" strokeWidth="5" />
          <rect x="78" y="58" width="44" height="28" rx="8" fill="#d0ebff" />
        </>
      );
    case "water":
      return (
        <>
          <path d="M100 40 C70 92 62 128 100 160 C138 128 130 92 100 40" fill="#4da8da" />
          <path d="M88 92 Q100 80 112 96" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        </>
      );
    case "cookie":
      return (
        <>
          <circle cx="100" cy="104" r="52" fill="#d9480f" />
          <circle cx="80" cy="90" r="7" fill="#6d4c41" />
          <circle cx="118" cy="88" r="6" fill="#6d4c41" />
          <circle cx="96" cy="120" r="7" fill="#6d4c41" />
          <circle cx="124" cy="118" r="5" fill="#6d4c41" />
        </>
      );
    case "pizza":
      return (
        <>
          <path d="M100 40 L164 156 H36 Z" fill="#ffd43b" />
          <path d="M100 58 L148 148 H52 Z" fill="#fa5252" />
          <circle cx="100" cy="100" r="8" fill="#ffd43b" />
          <circle cx="86" cy="122" r="7" fill="#ffd43b" />
          <circle cx="116" cy="124" r="7" fill="#ffd43b" />
        </>
      );
    case "egg":
      return <ellipse cx="100" cy="104" rx="36" ry="48" fill="#fff" stroke="#e9c46a" strokeWidth="6" />;
    case "cheese":
      return (
        <>
          <path d="M40 140 L100 48 L160 140 Z" fill="#ffd43b" />
          <circle cx="96" cy="100" r="8" fill="#fcc419" />
          <circle cx="118" cy="122" r="6" fill="#fcc419" />
        </>
      );
    case "juice":
      return (
        <>
          <rect x="70" y="64" width="60" height="88" rx="10" fill="#ff922b" />
          <rect x="70" y="64" width="60" height="22" rx="10" fill="#ffd8a8" />
          <path d="M100 40 V64" stroke="#adb5bd" strokeWidth="6" />
          <circle cx="100" cy="38" r="8" fill="#ff6b9d" />
        </>
      );
    case "head":
      return <Face x={100} y={104} s={1.25} />;
    case "eyes":
      return (
        <>
          <ellipse cx="70" cy="100" rx="28" ry="34" fill="#fff" stroke="#2d3142" strokeWidth="4" />
          <ellipse cx="130" cy="100" rx="28" ry="34" fill="#fff" stroke="#2d3142" strokeWidth="4" />
          <circle cx="74" cy="104" r="12" fill="#2d3142" />
          <circle cx="134" cy="104" r="12" fill="#2d3142" />
        </>
      );
    case "nose":
      return (
        <path d="M100 60 L68 132 H132 Z" fill="#ffe0bd" stroke="#e0b894" strokeWidth="4" />
      );
    case "mouth":
      return (
        <>
          <ellipse cx="100" cy="110" rx="52" ry="28" fill="#c92a2a" />
          <path d="M60 104 Q100 92 140 104" fill="#ff8fab" />
        </>
      );
    case "ears":
      return (
        <>
          <ellipse cx="62" cy="100" rx="26" ry="38" fill="#ffe0bd" />
          <ellipse cx="138" cy="100" rx="26" ry="38" fill="#ffe0bd" />
          <ellipse cx="62" cy="100" rx="12" ry="20" fill="#ffc9de" />
          <ellipse cx="138" cy="100" rx="12" ry="20" fill="#ffc9de" />
        </>
      );
    case "hands":
      return (
        <>
          <rect x="40" y="78" width="48" height="64" rx="20" fill="#ffe0bd" />
          <rect x="112" y="78" width="48" height="64" rx="20" fill="#ffe0bd" />
        </>
      );
    case "feet":
      return (
        <>
          <ellipse cx="70" cy="120" rx="28" ry="18" fill="#ffe0bd" />
          <ellipse cx="130" cy="120" rx="28" ry="18" fill="#ffe0bd" />
          <circle cx="50" cy="112" r="8" fill="#ffe0bd" />
          <circle cx="110" cy="112" r="8" fill="#ffe0bd" />
        </>
      );
    case "tummy":
      return <ellipse cx="100" cy="110" rx="52" ry="48" fill="#ffe0bd" />;
    case "hair":
      return (
        <>
          <path d="M46 120 Q60 40 100 48 Q140 40 154 120 Q100 88 46 120" fill="#6d4c41" />
        </>
      );
    case "arms":
      return (
        <>
          <rect x="28" y="86" width="144" height="28" rx="14" fill="#ffe0bd" />
          <circle cx="100" cy="100" r="18" fill="#ffd6a5" />
        </>
      );
    case "run":
      return (
        <>
          <Face x={108} y={64} s={0.7} />
          <path d="M108 84 L96 124" stroke="#2d3142" strokeWidth="8" strokeLinecap="round" />
          <path d="M96 124 L70 156 M96 124 L128 158" stroke="#2d3142" strokeWidth="8" strokeLinecap="round" />
          <path d="M104 100 L64 108 M104 100 L148 86" stroke="#2d3142" strokeWidth="8" strokeLinecap="round" />
        </>
      );
    case "jump":
      return (
        <>
          <Face x={100} y={58} s={0.7} />
          <path d="M100 78 L100 118" stroke="#2d3142" strokeWidth="8" strokeLinecap="round" />
          <path d="M100 118 L72 100 M100 118 L128 100" stroke="#2d3142" strokeWidth="8" strokeLinecap="round" />
          <path d="M72 150 Q100 130 128 150" fill="none" stroke="#4da8da" strokeWidth="6" />
        </>
      );
    case "eat":
      return (
        <>
          <Face x={86} y={96} />
          <circle cx="148" cy="96" r="18" fill="#fa5252" />
          <path d="M118 96 H132" stroke="#2d3142" strokeWidth="6" />
        </>
      );
    case "sleep":
      return (
        <>
          <Face x={90} y={110} />
          <text x="132" y="70" fontFamily="Fredoka, sans-serif" fontSize="28" fill="#5c7cfa" fontWeight="700">
            zZ
          </text>
        </>
      );
    case "play":
      return (
        <>
          <circle cx="100" cy="108" r="40" fill="#ff7a45" />
          <circle cx="100" cy="108" r="28" fill="#fff" />
          <circle cx="100" cy="108" r="16" fill="#4da8da" />
        </>
      );
    case "sit":
      return (
        <>
          <Face x={100} y={70} s={0.7} />
          <path d="M100 90 L100 118 H140" stroke="#2d3142" strokeWidth="8" strokeLinecap="round" />
          <path d="M100 118 L78 150" stroke="#2d3142" strokeWidth="8" strokeLinecap="round" />
          <rect x="120" y="118" width="40" height="14" rx="4" fill="#7b5ea7" />
        </>
      );
    case "stand":
      return (
        <>
          <Face x={100} y={58} s={0.7} />
          <path d="M100 78 V130" stroke="#2d3142" strokeWidth="8" strokeLinecap="round" />
          <path d="M100 96 H70 M100 96 H130" stroke="#2d3142" strokeWidth="8" strokeLinecap="round" />
          <path d="M100 130 L80 168 M100 130 L120 168" stroke="#2d3142" strokeWidth="8" strokeLinecap="round" />
        </>
      );
    case "walk":
      return (
        <>
          <Face x={104} y={58} s={0.7} />
          <path d="M104 78 L96 122" stroke="#2d3142" strokeWidth="8" strokeLinecap="round" />
          <path d="M96 122 L74 158 M96 122 L126 150" stroke="#2d3142" strokeWidth="8" strokeLinecap="round" />
          <path d="M100 100 L72 114 M100 100 L132 90" stroke="#2d3142" strokeWidth="8" strokeLinecap="round" />
        </>
      );
    case "drink":
      return (
        <>
          <rect x="78" y="88" width="44" height="64" rx="8" fill="#4da8da" />
          <path d="M100 88 Q128 48 150 60" fill="none" stroke="#4da8da" strokeWidth="8" strokeLinecap="round" />
        </>
      );
    case "clap":
      return (
        <>
          <ellipse cx="70" cy="108" rx="28" ry="36" fill="#ffe0bd" transform="rotate(-20 70 108)" />
          <ellipse cx="130" cy="108" rx="28" ry="36" fill="#ffe0bd" transform="rotate(20 130 108)" />
        </>
      );
    case "i-like":
      return (
        <path d="M100 156 L40 92 Q40 48 70 48 Q90 48 100 72 Q110 48 130 48 Q160 48 160 92 Z" fill="#ff6b9d" />
      );
    case "i-see":
      return (
        <>
          <ellipse cx="100" cy="100" rx="60" ry="36" fill="#fff" stroke="#2d3142" strokeWidth="6" />
          <circle cx="100" cy="100" r="18" fill="#4da8da" />
          <circle cx="100" cy="100" r="8" fill="#2d3142" />
        </>
      );
    case "i-am-happy":
      return <Face x={100} y={104} s={1.3} />;
    case "this-is":
      return (
        <>
          <rect x="54" y="54" width="92" height="92" rx="16" fill="#fff" stroke="#2d3142" strokeWidth="5" />
          <text x="100" y="116" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontSize="34" fontWeight="700" fill="#ff7a45">
            mine
          </text>
        </>
      );
    case "i-want":
      return (
        <>
          <Face x={78} y={104} />
          <text x="132" y="116" fontFamily="Fredoka, sans-serif" fontSize="48" fontWeight="700" fill="#ff7a45">
            +
          </text>
        </>
      );
    case "i-can":
      return (
        <>
          <Face x={100} y={70} s={0.7} />
          <path d="M100 90 V128" stroke="#2d3142" strokeWidth="8" />
          <path d="M100 128 L70 100 M100 128 L130 100" stroke="#2d3142" strokeWidth="8" strokeLinecap="round" />
        </>
      );
    case "lets-go":
      return (
        <>
          <path d="M40 120 L100 56 L160 120" fill="#ff7a45" />
          <rect x="84" y="120" width="32" height="36" fill="#4da8da" />
        </>
      );
    case "come-here":
      return (
        <>
          <Face x={128} y={96} s={0.9} />
          <path d="M40 108 H96" stroke="#ff7a45" strokeWidth="10" strokeLinecap="round" />
          <path d="M80 86 L96 108 L80 130" fill="none" stroke="#ff7a45" strokeWidth="10" strokeLinecap="round" />
        </>
      );
    case "i-am-hungry":
      return (
        <>
          <Face x={86} y={96} />
          <circle cx="148" cy="108" r="22" fill="#ffd43b" />
          <path d="M148 90 V126 M136 108 H160" stroke="#f59f00" strokeWidth="4" />
        </>
      );
    case "good-night":
      return (
        <>
          <path d="M120 64 A44 44 0 1 1 84 140 A34 34 0 1 0 120 64" fill="#ffe066" />
          <circle cx="150" cy="50" r="4" fill="#fff" />
          <circle cx="46" cy="70" r="3" fill="#fff" />
          <circle cx="60" cy="40" r="2.5" fill="#fff" />
        </>
      );

    case "house":
      return (
        <>
          <rect x="40" y="92" width="120" height="78" fill="#f4a261" />
          <path d="M28 96 L100 36 L172 96 Z" fill="#e76f51" />
          <rect x="86" y="118" width="28" height="52" fill="#6d4c41" />
          <rect x="52" y="110" width="22" height="22" fill="#c9ecff" />
          <rect x="126" y="110" width="22" height="22" fill="#c9ecff" />
        </>
      );
    case "room":
      return (
        <>
          <path d="M28 160 L28 70 L100 40 L172 70 L172 160 Z" fill="#fff" stroke="#2d3142" strokeWidth="4" />
          <path d="M28 70 L100 96 L172 70" fill="none" stroke="#2d3142" strokeWidth="4" />
          <path d="M100 96 V160" stroke="#2d3142" strokeWidth="4" />
        </>
      );
    case "kitchen":
      return (
        <>
          <rect x="36" y="108" width="128" height="52" rx="8" fill="#adb5bd" />
          <rect x="48" y="72" width="52" height="40" rx="6" fill="#868e96" />
          <circle cx="74" cy="92" r="8" fill="#fa5252" />
          <circle cx="148" cy="88" r="16" fill="#ff922b" />
          <rect x="140" y="52" width="16" height="22" fill="#868e96" />
        </>
      );
    case "bathroom":
      return (
        <>
          <rect x="48" y="88" width="104" height="52" rx="18" fill="#74c0fc" />
          <rect x="48" y="80" width="104" height="16" rx="8" fill="#4da8da" />
          <circle cx="148" cy="64" r="10" fill="#4da8da" />
          <path d="M148 74 V88" stroke="#4da8da" strokeWidth="6" />
        </>
      );
    case "bedroom":
      return (
        <>
          <rect x="32" y="108" width="136" height="44" rx="8" fill="#4da8da" />
          <rect x="40" y="86" width="50" height="28" rx="10" fill="#fff" />
          <rect x="32" y="148" width="16" height="18" fill="#6d4c41" />
          <rect x="152" y="148" width="16" height="18" fill="#6d4c41" />
        </>
      );
    case "door":
      return (
        <>
          <rect x="58" y="32" width="84" height="140" rx="8" fill="#c47a3a" />
          <rect x="68" y="44" width="64" height="116" rx="4" fill="#e8c39e" />
          <circle cx="118" cy="108" r="7" fill="#d4a017" />
        </>
      );
    case "window":
      return (
        <>
          <rect x="44" y="44" width="112" height="112" rx="8" fill="#c9ecff" stroke="#2d3142" strokeWidth="8" />
          <path d="M100 44 V156 M44 100 H156" stroke="#2d3142" strokeWidth="6" />
          <circle cx="156" cy="44" r="14" fill="#ffd43b" />
        </>
      );
    case "bed":
      return (
        <>
          <rect x="28" y="108" width="144" height="36" rx="8" fill="#5c7cfa" />
          <rect x="36" y="86" width="48" height="28" rx="10" fill="#fff" />
          <rect x="28" y="140" width="14" height="22" fill="#6d4c41" />
          <rect x="158" y="140" width="14" height="22" fill="#6d4c41" />
        </>
      );
    case "table":
      return (
        <>
          <ellipse cx="100" cy="92" rx="70" ry="22" fill="#d4a373" />
          <rect x="48" y="92" width="12" height="62" fill="#9c6644" />
          <rect x="140" y="92" width="12" height="62" fill="#9c6644" />
        </>
      );
    case "chair":
      return (
        <>
          <rect x="62" y="48" width="76" height="18" rx="6" fill="#8d6e63" />
          <rect x="62" y="96" width="76" height="18" rx="6" fill="#a98467" />
          <rect x="62" y="66" width="14" height="90" fill="#8d6e63" />
          <rect x="124" y="66" width="14" height="90" fill="#8d6e63" />
        </>
      );
    case "sofa":
      return (
        <>
          <rect x="28" y="92" width="144" height="52" rx="16" fill="#7b5ea7" />
          <rect x="40" y="76" width="52" height="28" rx="10" fill="#9b7ec7" />
          <rect x="108" y="76" width="52" height="28" rx="10" fill="#9b7ec7" />
          <rect x="28" y="140" width="18" height="16" fill="#5c4d7a" />
          <rect x="154" y="140" width="18" height="16" fill="#5c4d7a" />
        </>
      );
    case "shirt":
      return (
        <>
          <path d="M64 52 L100 72 L136 52 L168 78 L148 96 L148 156 H52 L52 96 L32 78 Z" fill="#4da8da" />
          <rect x="88" y="72" width="24" height="16" rx="6" fill="#ffe0bd" />
        </>
      );
    case "pants":
      return (
        <>
          <rect x="64" y="40" width="72" height="36" rx="8" fill="#4d96ff" />
          <rect x="64" y="72" width="32" height="92" rx="10" fill="#4d96ff" />
          <rect x="104" y="72" width="32" height="92" rx="10" fill="#3b7ddd" />
        </>
      );
    case "shoes":
      return (
        <>
          <ellipse cx="70" cy="120" rx="32" ry="18" fill="#2d3142" />
          <rect x="50" y="92" width="28" height="32" rx="8" fill="#4da8da" />
          <ellipse cx="136" cy="120" rx="32" ry="18" fill="#2d3142" />
          <rect x="116" y="92" width="28" height="32" rx="8" fill="#4da8da" />
        </>
      );
    case "socks":
      return (
        <>
          <path d="M70 48 V120 Q70 150 100 150 Q118 150 118 132 V110 H96 V48 Z" fill="#ff6b9d" />
          <path d="M96 110 H140 Q160 110 160 132 Q160 154 132 154 H100" fill="#ff8fab" />
        </>
      );
    case "hat":
      return (
        <>
          <ellipse cx="100" cy="128" rx="70" ry="16" fill="#e76f51" />
          <path d="M52 128 Q52 56 100 52 Q148 56 148 128 Z" fill="#ff7a45" />
          <rect x="48" y="112" width="104" height="14" fill="#2d3142" />
        </>
      );
    case "coat":
      return (
        <>
          <path d="M60 48 L100 68 L140 48 L168 78 L152 88 L152 164 H48 L48 88 L32 78 Z" fill="#3d5a80" />
          <path d="M100 68 V164" stroke="#fff" strokeWidth="4" strokeDasharray="6 6" />
        </>
      );
    case "bag":
      return (
        <>
          <rect x="54" y="72" width="92" height="88" rx="16" fill="#e76f51" />
          <path d="M78 72 Q78 40 100 40 Q122 40 122 72" fill="none" stroke="#6d4c41" strokeWidth="10" strokeLinecap="round" />
          <circle cx="100" cy="116" r="8" fill="#ffd166" />
        </>
      );
    case "dress":
      return (
        <>
          <circle cx="100" cy="52" r="16" fill="#ffe0bd" />
          <path d="M78 68 L122 68 L156 160 H44 Z" fill="#f783ac" />
        </>
      );
    case "pajamas":
      return (
        <>
          <path d="M64 52 L100 72 L136 52 L168 78 L148 96 L148 156 H52 L52 96 L32 78 Z" fill="#5c7cfa" />
          <circle cx="78" cy="112" r="8" fill="#ffe066" />
          <circle cx="110" cy="128" r="5" fill="#ffe066" />
        </>
      );
    case "shorts":
      return (
        <>
          <rect x="58" y="56" width="84" height="32" rx="8" fill="#2ec4b6" />
          <rect x="58" y="84" width="38" height="52" rx="10" fill="#2ec4b6" />
          <rect x="104" y="84" width="38" height="52" rx="10" fill="#22a99d" />
        </>
      );
    case "wake-up":
      return (
        <>
          <circle cx="58" cy="58" r="22" fill="#ffd43b" />
          <Face x={118} y={110} />
          <path d="M118 82 Q140 70 148 92" fill="none" stroke="#ffe0bd" strokeWidth="10" strokeLinecap="round" />
        </>
      );
    case "wash":
      return (
        <>
          <ellipse cx="70" cy="108" rx="26" ry="34" fill="#ffe0bd" />
          <ellipse cx="130" cy="108" rx="26" ry="34" fill="#ffe0bd" />
          <path d="M88 70 Q100 48 112 70" fill="none" stroke="#4da8da" strokeWidth="8" strokeLinecap="round" />
          <circle cx="94" cy="58" r="5" fill="#4da8da" />
          <circle cx="110" cy="50" r="4" fill="#74c0fc" />
        </>
      );
    case "brush":
      return (
        <>
          <Face x={78} y={108} />
          <rect x="118" y="88" width="52" height="14" rx="7" fill="#4da8da" />
          <rect x="158" y="80" width="18" height="30" rx="4" fill="#fff" stroke="#4da8da" strokeWidth="3" />
        </>
      );
    case "toothbrush":
      return (
        <>
          <rect x="28" y="92" width="110" height="16" rx="8" fill="#4da8da" />
          <rect x="130" y="80" width="42" height="40" rx="8" fill="#fff" stroke="#4da8da" strokeWidth="4" />
          <path d="M138 88 V112 M150 88 V112 M162 88 V112" stroke="#74c0fc" strokeWidth="4" />
        </>
      );
    case "soap":
      return (
        <>
          <rect x="52" y="84" width="96" height="52" rx="20" fill="#ffd6ea" />
          <circle cx="64" cy="68" r="10" fill="#fff" />
          <circle cx="86" cy="56" r="14" fill="#fff" opacity="0.85" />
          <circle cx="118" cy="62" r="8" fill="#fff" />
        </>
      );
    case "towel":
      return (
        <>
          <rect x="48" y="40" width="104" height="120" rx="12" fill="#ffa8a8" />
          <rect x="48" y="40" width="104" height="22" rx="12" fill="#ff8787" />
          <path d="M70 88 H130 M70 108 H130 M70 128 H130" stroke="#fff" strokeWidth="4" opacity="0.5" />
        </>
      );
    case "comb":
      return (
        <>
          <rect x="36" y="72" width="128" height="22" rx="10" fill="#f4a261" />
          <g fill="#f4a261">
            <rect x="48" y="94" width="8" height="48" rx="3" />
            <rect x="68" y="94" width="8" height="48" rx="3" />
            <rect x="88" y="94" width="8" height="48" rx="3" />
            <rect x="108" y="94" width="8" height="48" rx="3" />
            <rect x="128" y="94" width="8" height="48" rx="3" />
            <rect x="148" y="94" width="8" height="48" rx="3" />
          </g>
        </>
      );
    case "get-dressed":
      return (
        <>
          <Face x={100} y={58} s={0.72} />
          <path d="M70 78 L100 92 L130 78 L156 100 L140 112 L140 160 H60 L60 112 L44 100 Z" fill="#4da8da" />
        </>
      );
    case "breakfast":
      return (
        <>
          <ellipse cx="100" cy="116" rx="62" ry="40" fill="#fff" stroke="#adb5bd" strokeWidth="6" />
          <ellipse cx="82" cy="112" rx="18" ry="14" fill="#ffd43b" />
          <rect x="108" y="100" width="36" height="24" rx="4" fill="#e7c07b" />
        </>
      );
    case "i-am-sleepy":
      return (
        <>
          <g transform="translate(90 110)">
            <circle cx="0" cy="0" r="36" fill="#ffe0bd" />
            <path d="M-16 -6 Q-10 -12 -4 -6" fill="none" stroke="#2d3142" strokeWidth="3" strokeLinecap="round" />
            <path d="M4 -6 Q10 -12 16 -6" fill="none" stroke="#2d3142" strokeWidth="3" strokeLinecap="round" />
            <path d="M-12 12 Q0 18 12 12" fill="none" stroke="#2d3142" strokeWidth="3" strokeLinecap="round" />
          </g>
          <text x="140" y="70" fontFamily="Fredoka, sans-serif" fontSize="28" fill="#5c7cfa" fontWeight="700">
            zZ
          </text>
        </>
      );
    case "i-dont-know":
      return (
        <>
          <Face x={86} y={108} />
          <text x="148" y="100" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontSize="64" fontWeight="700" fill="#5c7cfa">
            ?
          </text>
        </>
      );

    default:
      return <Face x={100} y={104} />;
  }
}
