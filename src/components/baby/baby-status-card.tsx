import { Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { babyMetrics, babyProfile } from "@/lib/mock-data";
import { getIcon } from "@/lib/icon-map";
import { RISK_COLORS } from "@/lib/types";
import { cn } from "@/lib/utils";

export function BabyStatusCard() {
  return (
    <Card className="rounded-[2rem] bg-gradient-to-br from-ob-mint via-[#0ea5b0] to-ob-blue text-white shadow-xl shadow-ob-blue/20">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white/80">Bugungi holat</p>
          <p className="mt-2 text-4xl font-extrabold tracking-tight">{babyProfile.status}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-white/80">
            <Sparkles className="size-4" />
            Barcha ko&apos;rsatkichlar bazaviy darajaga mos keladi
          </p>
        </div>
        <div className="flex size-20 items-center justify-center rounded-full bg-white/15 text-3xl backdrop-blur">
          👶
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {babyMetrics.map((m) => {
          const Icon = getIcon(m.icon);
          const colors = RISK_COLORS[m.status];
          return (
            <div key={m.id} className="rounded-2xl bg-white/10 p-3.5 backdrop-blur">
              <span
                className={cn(
                  "mb-2 flex size-8 items-center justify-center rounded-lg bg-white/20"
                )}
              >
                <Icon className="size-4" />
              </span>
              <p className="text-xs font-semibold text-white/70">{m.label}</p>
              <p className="text-sm font-bold">{m.value}</p>
              <p className="text-[10px] text-white/60">{m.sub}</p>
              <span className={cn("mt-1 inline-block size-1.5 rounded-full", colors.bg)} />
            </div>
          );
        })}
      </div>
    </Card>
  );
}
