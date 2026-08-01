"use client";

import { MessageCircle } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { openWhatsAppOrder } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type OrderButtonProps = ButtonProps & {
  item?: string;
  quantity?: string;
  label?: string;
  showIcon?: boolean;
};

export function OrderButton({
  item,
  quantity,
  label = "Order Now",
  showIcon = false,
  className,
  variant = "default",
  onClick,
  ...props
}: OrderButtonProps) {
  return (
    <Button
      type="button"
      variant={variant}
      className={cn(className)}
      {...props}
      onClick={(e) => {
        openWhatsAppOrder(item, quantity);
        onClick?.(e);
      }}
    >
      {showIcon && <MessageCircle className="size-4" />}
      {label}
    </Button>
  );
}
