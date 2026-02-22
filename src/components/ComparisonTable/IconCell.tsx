export function IconCell({ value }: { value: string }) {
  const v = value.trim();
  if (["✓", "✔", "☑"].includes(v))
    return <span className="text-green-600 text-xl font-bold">✔</span>;
  if (["✗", "✘", "✕"].includes(v))
    return <span className="text-red-600 text-xl font-bold">✘</span>;
  return <span>{value}</span>;
}
