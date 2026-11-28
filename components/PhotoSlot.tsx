export function PhotoSlot({ label }: { label: string }) {
  return (
    <div className="flex aspect-[4/3] items-end border border-dashed border-gold bg-sand/50 p-5" role="img" aria-label={label}>
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-gold-deep">Photograph needed</p>
        <p className="mt-2 max-w-sm text-sm leading-6 text-ink">{label}</p>
      </div>
    </div>
  );
}
