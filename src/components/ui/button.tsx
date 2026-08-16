import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-ob-purple to-ob-pink text-white shadow-lg shadow-ob-purple/25 hover:shadow-xl hover:shadow-ob-purple/30 hover:-translate-y-0.5 active:translate-y-0",
        secondary:
          "bg-ob-purple-light text-ob-purple hover:bg-ob-purple-light/70",
        outline:
          "border-2 border-border bg-white text-foreground hover:border-ob-purple/40 hover:bg-ob-purple-light/40",
        ghost: "hover:bg-muted text-foreground",
        soft: "bg-white text-foreground shadow-md shadow-black/5 hover:shadow-lg hover:-translate-y-0.5",
        destructive: "bg-ob-red text-white hover:bg-ob-red/90 shadow-md shadow-ob-red/20",
        link: "text-ob-purple underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2 has-[>svg]:px-5",
        sm: "h-9 rounded-full px-4 text-sm has-[>svg]:px-3.5",
        lg: "h-14 rounded-full px-8 text-base has-[>svg]:px-7",
        icon: "size-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
