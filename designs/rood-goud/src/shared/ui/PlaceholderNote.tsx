export function PlaceholderNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-6 inline-block border border-dashed border-notice-border bg-notice px-4 py-2 text-sm font-semibold text-notice-ink">
      {children}
    </p>
  );
}
