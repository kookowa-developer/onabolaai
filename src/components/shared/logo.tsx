import { HeartPulse } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className, iconOnly = false }: { className?: string; iconOnly?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="relative flex size-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-ob-purple via-ob-pink to-ob-blue shadow-md shadow-ob-purple/30">
        <HeartPulse className="size-5 text-white" strokeWidth={2.4} />
      </span>
      {!iconOnly && (
        <span className="text-lg font-extrabold tracking-tight">
          OnaBola <span className="text-gradient-brand">AI</span>
        </span>
      )}
    </div>
  );
}
