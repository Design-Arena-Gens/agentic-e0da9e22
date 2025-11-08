import { forwardRef } from "react";
import { cn } from "@/components/ui/cn";

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;

export const Select = forwardRef<HTMLSelectElement, SelectProps>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      "w-full appearance-none rounded-2xl border border-white/10 bg-black/40 px-4 py-2 text-sm text-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40",
      className
    )}
    {...props}
  >
    {children}
  </select>
));

Select.displayName = "Select";
