import { cn } from "@/components/ui/cn";

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  subtle?: boolean;
};

export function Card({ subtle = false, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur",
        subtle && "border-white/5 bg-white/2",
        className
      )}
      {...props}
    />
  );
}
