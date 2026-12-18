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
      className="flex items-center gap-[18px] rounded-card bg-sugar px-6 py-5 font-serif text-[22px] text-brick shadow-card transition hover:-translate-y-0.5 hover:shadow-lift"
    >
      <span className="flex size-[54px] flex-none items-center justify-center rounded-full bg-cream">{icon}</span>
      <span>
        <b className="mb-0.5 block font-sans text-xs font-bold uppercase tracking-[0.14em] text-gold">{label}</b>
        {value}
      </span>
    </a>
  );
}
