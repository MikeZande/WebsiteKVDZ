import Link from "next/link";
import { cn } from "@/shared/lib/cn";

export function InlineLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "font-bold text-brick underline decoration-gold decoration-2 underline-offset-4 hover:text-brick-dark hover:decoration-brick",
        className,
      )}
    >
      {children}
    </Link>
  );
}
