export function PlaceholderNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-6 inline-block border border-dashed border-note-line bg-note px-4 py-2 text-sm font-semibold text-note-ink">
      {children}
    </p>
  );
}
