import Link from "next/link";
import { cn } from "@/shared/lib/cn";

/** Link in lopende tekst: onderstreept in de accentkleur. */
export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const classes = cn(
    "font-semibold underline decoration-crust decoration-1 underline-offset-[6px] transition-[text-decoration-color,text-decoration-thickness] hover:decoration-2",
    className,
  );
  if (href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
