type Props = {
  href: string;
  label: string;
  value: string;
  icon: React.ReactNode;
};

/** Klikbaar contactbord: de hele kaart belt of mailt. */
export function ContactMethod({ href, label, value, icon }: Props) {
  return (
    <a
      href={href}
      className="group block border-2 border-gold bg-wine-800 p-1.5 shadow-plaque transition hover:-translate-y-0.5 hover:bg-wine-700"
    >
      <span className="flex items-center gap-4 border border-gold/60 px-4 py-4 sm:gap-5 sm:px-5">
        <span className="flex size-11 flex-none sm:size-14 items-center justify-center rounded-full border-2 border-gold text-gold-light">
          {icon}
        </span>
        <span className="min-w-0">
          <b className="block font-engraved text-xs font-bold uppercase tracking-[0.2em] text-gold">{label}</b>
          <span className="block break-words font-display text-lg font-bold text-gold-pale decoration-gold underline-offset-4 group-hover:underline sm:text-2xl">
            {value}
          </span>
        </span>
      </span>
    </a>
  );
}
