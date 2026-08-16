"use client";

import { Bell, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { doctorAlerts } from "@/lib/mock-data";
import { RISK_COLORS } from "@/lib/types";
import { cn } from "@/lib/utils";

export function AlertsFeed({ onSelectPatient }: { onSelectPatient: (id: string) => void }) {
  return (
    <Card className="rounded-[2rem]">
      <div className="flex items-center gap-2">
        <Bell className="size-4 text-ob-purple" />
        <p className="text-sm font-bold uppercase tracking-wide text-ob-purple">Avtomatik signallar</p>
        <span className="ml-auto flex size-2.5 rounded-full bg-rose-500 animate-pulse-soft" />
        <span className="text-[11px] font-semibold text-muted-foreground">Jonli</span>
      </div>

      <div className="flex flex-col gap-2.5">
        {doctorAlerts.map((a) => {
          const colors = RISK_COLORS[a.level];
          return (
            <button
              key={a.id}
              onClick={() => onSelectPatient(a.patientId)}
              className="flex items-center gap-3 rounded-2xl border border-border/70 p-3.5 text-left transition-colors hover:bg-muted/40"
            >
              <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full", colors.bgSoft)}>
                <span className={cn("size-2.5 rounded-full", colors.bg)} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold leading-snug">{a.text}</p>
                <p className="text-xs text-muted-foreground">{a.time}</p>
              </div>
              <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
            </button>
          );
        })}
      </div>
    </Card>
  );
}
