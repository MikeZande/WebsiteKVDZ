export function PlaceholderNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-6 inline-block rounded-2xl border border-dashed border-note-line bg-note px-4 py-2.5 text-sm font-semibold text-note-ink">
      {children}
    </p>
  );
}
