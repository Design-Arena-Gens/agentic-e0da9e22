import { cn } from "@/components/ui/cn";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "positive" | "warning" | "neutral";
};

const tones: Record<NonNullable<BadgeProps["tone"]>, string> = {
  positive: "bg-emerald-500/20 text-emerald-300",
  warning: "bg-yellow-500/20 text-yellow-200",
  neutral: "bg-white/10 text-white/80"
};

export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn("inline-flex items-center rounded-full px-3 py-1 text-xs font-medium", tones[tone], className)}
      {...props}
    />
  );
}
