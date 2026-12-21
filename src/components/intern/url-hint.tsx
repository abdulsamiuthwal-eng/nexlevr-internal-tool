export function UrlHint({ example }: { example: string }) {
  return (
    <p className="text-[11px] text-[var(--ink-soft)]">
      Format: <span className="font-mono">{example}</span>
    </p>
  );
}
