export function CharacterCount({
  current,
  max,
}: {
  current: number;
  max: number;
}) {
  const nearLimit = current >= max * 0.9;
  return (
    <p
      className={`text-right text-[11px] font-medium ${
        nearLimit ? 'text-[var(--accent)]' : 'text-[var(--ink-soft)]'
      }`}
    >
      {current} / {max}
    </p>
  );
}
