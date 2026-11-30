import type { ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

export const buttonStyles = cva(
  "press inline-flex h-12 items-center justify-center px-5 text-sm font-medium transition-opacity duration-200 disabled:cursor-not-allowed disabled:opacity-40",
  {
    variants: {
      tone: {
        seal: "bg-seal text-onseal hover:opacity-90",
        ghost: "border border-ink bg-transparent text-ink hover:bg-ink hover:text-paper",
      },
    },
    defaultVariants: { tone: "seal" },
  },
);

export function Button({
  tone,
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonStyles>) {
  return <button type={type} className={cn(buttonStyles({ tone }), className)} {...props} />;
}
