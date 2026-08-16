import { Users, AlertTriangle, Eye, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { doctorTodayStats } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const stats = [
  { label: "ta bemor", value: doctorTodayStats.totalPatients, icon: Users, color: "text-ob-purple", bg: "bg-ob-purple-light" },
  { label: "ta yuqori xavf", value: doctorTodayStats.highRisk, icon: AlertTriangle, color: "text-rose-600", bg: "bg-ob-red-light" },
  { label: "ta kuzatuv kerak", value: doctorTodayStats.needsMonitoring, icon: Eye, color: "text-amber-600", bg: "bg-ob-yellow-light" },
  { label: "ta barqaror", value: doctorTodayStats.stable, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-ob-green-light" },
];

export function TodayStats() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {stats.map((s) => (
        <Card key={s.label} className="gap-2 p-5">
          <span className={cn("flex size-10 items-center justify-center rounded-xl", s.bg)}>
            <s.icon className={cn("size-5", s.color)} />
          </span>
          <p className="text-2xl font-extrabold leading-none">{s.value}</p>
          <p className="text-xs font-semibold text-muted-foreground">{s.label}</p>
        </Card>
      ))}
    </div>
  );
}
