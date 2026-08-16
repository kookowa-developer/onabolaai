import { LineChart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { RiskTrajectoryChart } from "@/components/shared/risk-trajectory-chart";

export function RiskTrajectorySection() {
  return (
    <Card className="rounded-[2rem]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-ob-purple">
            <LineChart className="size-4" />
            Xavf yo&apos;nalishi
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Holatingiz vaqt davomida qanday o&apos;zgarmoqda?
          </p>
        </div>
        <div className="rounded-full bg-amber-50 px-3.5 py-1.5 text-center">
          <p className="text-[11px] font-semibold text-amber-700 leading-none">Birinchi signal</p>
          <p className="text-xs font-bold text-amber-800 mt-0.5">4 kun oldin</p>
        </div>
      </div>

      <RiskTrajectoryChart />

      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-ob-green" /> Barqaror
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-ob-yellow" /> Kuzatuv kerak
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-orange-500" /> Kuchaymoqda
        </span>
      </div>
    </Card>
  );
}
