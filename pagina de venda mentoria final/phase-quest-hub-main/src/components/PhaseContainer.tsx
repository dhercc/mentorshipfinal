import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PhaseContainerProps {
  children: ReactNode;
  className?: string;
  phaseNumber: number;
}

export const PhaseContainer = ({ children, className, phaseNumber }: PhaseContainerProps) => {
  return (
    <div className="min-h-screen w-full flex flex-col bg-background py-20 px-4">
      {/* Fixed phase indicator - smaller and at the top */}
      <div className="fixed top-4 left-4 flex items-center gap-2 z-50 bg-background/80 backdrop-blur-sm px-3 py-2 rounded-lg border border-primary/30">
        <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary/20 border border-primary/50">
          <span className="text-sm font-bold text-primary">{phaseNumber}</span>
        </div>
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Fase {phaseNumber}
        </span>
      </div>
      
      {/* Decorative top line */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-30 z-40"></div>
      
      {/* Content */}
      <div className={cn(
        "w-full max-w-5xl mx-auto animate-fade-in-up",
        className
      )}>
        {children}
      </div>
    </div>
  );
};
