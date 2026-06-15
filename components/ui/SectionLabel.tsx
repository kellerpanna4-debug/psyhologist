import { cn } from "@/lib/utils";

/** Small uppercase eyebrow label with a leading accent rule. */
export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("eyebrow inline-flex items-center gap-3 text-warm-brown", className)}>
      <span aria-hidden className="h-px w-8 bg-light-taupe" />
      {children}
    </span>
  );
}
