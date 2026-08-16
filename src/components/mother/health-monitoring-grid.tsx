import { ArrowDown, ArrowRight, ArrowUp, Activity } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Sparkline } from "@/components/shared/sparkline";
import { healthMetrics } from "@/lib/mock-data";
import { getIcon } from "@/lib/icon-map";
import { RISK_COLORS } from "@/lib/types";
import { cn } from "@/lib/utils";

export function HealthMonitoringGrid() {
  return (
    <div>
      <div className="mb-5 flex items-center gap-2">
        <Activity className="size-4 text-ob-purple" />
        <p className="text-sm font-bold uppercase tracking-wide text-ob-purple">Sog&apos;liq kuzatuvi</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {healthMetrics.map((m) => {
          const Icon = getIcon(m.icon);
          const colors = RISK_COLORS[m.status];
          const TrendIcon = m.trend === "up" ? ArrowUp : m.trend === "down" ? ArrowDown : ArrowRight;
          return (
            <Card key={m.id} className="gap-3 p-5">
              <div className="flex items-center justify-between">
                <span className={cn("flex size-9 items-center justify-center rounded-xl", colors.bgSoft)}>
                  <Icon className={cn("size-4.5", colors.text)} />
                </span>
                <span
                  className={cn(
                    "flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-bold",
                    colors.bgSoft,
                    colors.text
                  )}
                >
                  <TrendIcon className="size-3" />
                </span>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground">{m.label}</p>
                <p className="text-xl font-extrabold leading-tight">{m.current}</p>
                <p className="text-[11px] text-muted-foreground">Avvalgi: {m.previous}</p>
              </div>
              <Sparkline data={m.chart} color={colors.hex} />
            </Card>
          );
        })}
      </div>
    </div>
  );
}
