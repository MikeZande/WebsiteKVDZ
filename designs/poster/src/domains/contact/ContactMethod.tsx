type Props = {
  href: string;
  label: string;
  value: string;
  icon: React.ReactNode;
};

export function ContactMethod({ href, label, value, icon }: Props) {
  return (
    <a
      href={href}
      className="group flex items-center gap-4 border-4 border-ink bg-mustard px-4 py-4 shadow-hard transition hover:bg-mint motion-safe:hover:-translate-x-0.5 motion-safe:hover:-translate-y-0.5 hover:shadow-hard-lg sm:gap-5 sm:px-5"
    >
      <span className="grid size-14 flex-none place-items-center rounded-full bg-ink text-mustard">{icon}</span>
      <span className="min-w-0">
        <span className="block text-xs font-extrabold uppercase tracking-[0.16em]">{label}</span>
        <span className="block break-words font-display text-[clamp(1.4rem,5vw,2rem)] leading-tight tracking-[0.01em]">
          {value}
        </span>
      </span>
    </a>
  );
}
