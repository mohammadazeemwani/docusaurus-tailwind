import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@site/src/lib/utils";
import "./button.css";

interface ButtonProps extends React.ComponentProps<"button"> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon" | "icon-sm" | "icon-lg";
  asChild?: boolean;
}

const Button = ({ className = "", variant = "default", size = "default", asChild = false, ...props }: ButtonProps) => {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(`btn btn--${variant} btn--${size}`, className)}
      {...props}
    />
  );
};

export { Button };
