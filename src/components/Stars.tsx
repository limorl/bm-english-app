export function Stars({
  value,
  max = 3,
  size = "md",
}: {
  value: number;
  max?: number;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <span className={`stars stars-${size}`} aria-label={`${value} of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < value ? "star on" : "star"}>
          ★
        </span>
      ))}
    </span>
  );
}
