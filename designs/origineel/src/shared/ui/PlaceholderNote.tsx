export function PlaceholderNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 inline-block rounded-[10px] border border-dashed border-[#d9a400] bg-[#fff3cd] px-4 py-2 font-sans text-sm font-semibold text-[#6b4e00]">
      {children}
    </p>
  );
}
