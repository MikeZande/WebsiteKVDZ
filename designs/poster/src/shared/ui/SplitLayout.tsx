import { cn } from "@/shared/lib/cn";

export function SplitLayout({
  children,
  align = "center",
  className,
}: {
  children: React.ReactNode;
  align?: "start" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-12 md:grid-cols-2 md:gap-16",
        align === "start" ? "items-start" : "items-center",
        className,
      )}
    >
      {children}
    </div>
  );
}
