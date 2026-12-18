import Link from "next/link";
import { cn } from "@/shared/lib/cn";

export function InlineLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "font-bold underline decoration-2 underline-offset-4 transition-colors",
        "text-gold-light decoration-gold hover:text-gold-pale",
        "group-data-[tone=light]/tone:text-carmine group-data-[tone=light]/tone:hover:text-wine-700",
        className,
      )}
    >
      {children}
    </Link>
  );
}
