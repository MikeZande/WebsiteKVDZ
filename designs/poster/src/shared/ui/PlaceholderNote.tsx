export function PlaceholderNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-6 inline-block border-2 border-dashed border-ink bg-paper px-4 py-2 text-sm font-semibold">
      {children}
    </p>
  );
}
