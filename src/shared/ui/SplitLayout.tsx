import { cn } from "@/shared/lib/cn";

export function SplitLayout({
  children,
  align = "center",
}: {
  children: React.ReactNode;
  align?: "start" | "center";
}) {
  return (
    <div className={cn("grid gap-8 md:grid-cols-2 md:gap-14", align === "start" ? "items-start" : "items-center")}>
      {children}
    </div>
  );
}
