import Link from "next/link";
import { cn } from "@/shared/lib/cn";

export function InlineLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn("font-bold underline decoration-[3px] underline-offset-4 hover:decoration-mint", className)}
    >
      {children}
    </Link>
  );
}
