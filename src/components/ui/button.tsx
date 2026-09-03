import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-all duration-500 [transition-timing-function:var(--ease-luxe)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        /* Brand variants */
        luxe: "bg-primary text-primary-foreground tracking-[0.12em] uppercase shadow-[var(--shadow-soft)] hover:bg-wine-deep hover:shadow-[var(--shadow-lift)] hover:-translate-y-0.5",
        gold: "bg-accent text-accent-foreground tracking-[0.12em] uppercase shadow-[var(--shadow-soft)] hover:brightness-105 hover:-translate-y-0.5",
        outlineLuxe:
          "border border-primary/40 bg-transparent text-primary tracking-[0.12em] uppercase hover:border-primary hover:bg-primary hover:text-primary-foreground hover:-translate-y-0.5",
        outlineGold:
          "border border-accent/60 bg-transparent text-accent tracking-[0.12em] uppercase hover:bg-accent hover:text-accent-foreground hover:-translate-y-0.5",
        onDark:
          "bg-ivory text-primary tracking-[0.12em] uppercase hover:bg-accent hover:text-accent-foreground hover:-translate-y-0.5",
        whatsapp:
          "bg-[oklch(0.62_0.17_150)] text-ivory tracking-[0.12em] uppercase hover:brightness-110 hover:-translate-y-0.5",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
        luxe: "h-12 rounded-md px-7 text-[0.72rem] md:text-xs",
        luxeLg: "h-14 rounded-md px-9 text-[0.75rem] md:text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);


export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
