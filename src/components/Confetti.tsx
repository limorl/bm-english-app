export function Confetti({ show, burst = false }: { show: boolean; burst?: boolean }) {
  if (!show) return null;
  const bits = Array.from({ length: burst ? 42 : 18 }, (_, i) => i);
  const colors = ["#ff7a45", "#ffd166", "#2ec4b6", "#7b5ea7", "#4da8da", "#ff6b9d", "#51cf66"];
  return (
    <div className={`confetti ${burst ? "confetti-burst" : ""}`} aria-hidden>
      {bits.map((i) => (
        <span
          key={i}
          className="confetti-bit"
          style={{
            left: `${4 + ((i * 9) % 92)}%`,
            animationDelay: `${(i % 10) * 0.06}s`,
            animationDuration: burst ? `${1.4 + (i % 5) * 0.18}s` : "1.2s",
            background: colors[i % colors.length],
          }}
        />
      ))}
    </div>
  );
}
