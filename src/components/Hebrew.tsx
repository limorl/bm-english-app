export function Hebrew({
  text,
  opacity = 1,
}: {
  text: string;
  opacity?: number;
}) {
  if (opacity <= 0.02) return <p className="he he-hidden"> </p>;
  return (
    <p className="he" lang="he" dir="rtl" style={{ opacity }}>
      {text}
    </p>
  );
}
