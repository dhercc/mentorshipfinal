import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface NeonButtonProps {
  children: ReactNode;
  onClick: () => void;
  className?: string;
  pulse?: boolean;
  disabled?: boolean;
}

export const NeonButton = ({ children, onClick, className, pulse = true, disabled = false }: NeonButtonProps) => {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "relative px-8 py-6 text-lg font-bold uppercase tracking-wider",
        "bg-primary text-primary-foreground",
        "border-2 border-primary",
        "transition-all duration-300",
        "hover:scale-105 hover:brightness-110",
        pulse && "animate-neon-pulse",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
        className
      )}
      style={{
        boxShadow: disabled ? 'none' : '0 0 20px hsl(var(--neon-glow) / 0.5), 0 0 40px hsl(var(--neon-glow) / 0.3), inset 0 0 10px hsl(var(--neon-glow) / 0.2)'
      }}
    >
      {children}
    </Button>
  );
};
