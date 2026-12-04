export function ModelSizePreview({ baselineMb, compressedMb }: { baselineMb: number; compressedMb: number }) {
  const sizes = [
    { label: "Baseline", size: baselineMb },
    { label: "Compressed", size: compressedMb },
  ];

  return (
    <figure className="flex aspect-video flex-col justify-center gap-2 bg-page px-3 py-2 text-xs text-ink">
      {sizes.map(({ label, size }) => (
        <div key={label}>
          <div className="mb-1 flex justify-between gap-1 tabular-nums">
            <span>{label}</span>
            <span>{size} MB</span>
          </div>
          <div className="h-1.5 bg-surface" aria-hidden="true">
            <div className="h-full bg-accent" style={{ width: `${(size / baselineMb) * 100}%` }} />
          </div>
        </div>
      ))}
    </figure>
  );
}
