export function LabelContent({ text }: { text: string }) {
  if (!text) return null;
  const lines = text.split("\n");
  if (lines.length === 1) return <>{text}</>;

  return (
    <div>
      <span>{lines[0]}</span>
      <ul className="mt-1 ml-4 text-xs text-slate-500 list-disc">
        {lines.slice(1).map((line, i) => (
          <li key={i} className="mb-0.5">
            {line.replace(/^•\s*/, "")}
          </li>
        ))}
      </ul>
    </div>
  );
}
