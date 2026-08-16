"use client";

import { useState } from "react";
import { Video, Loader2, Sparkles, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { babyDailyCheckSignals } from "@/lib/mock-data";
import { RISK_COLORS } from "@/lib/types";
import { cn } from "@/lib/utils";

export function DailyCheck() {
  const [phase, setPhase] = useState<"idle" | "loading" | "done">("idle");

  function run() {
    setPhase("loading");
    setTimeout(() => setPhase("done"), 1700);
  }

  const overall = babyDailyCheckSignals.some((s) => s.status !== "green") ? "yellow" : "green";

  return (
    <Card className="rounded-[2rem]">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-ob-purple">Bugungi 10 soniya</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Qisqa video yoki ovozli kuzatuv orqali bolangiz holatini qayd eting.
        </p>
      </div>

      {phase === "idle" && (
        <button
          onClick={run}
          className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed border-ob-blue/40 bg-ob-blue-light/30 py-10 text-center transition-colors hover:bg-ob-blue-light/50"
        >
          <span className="flex size-14 items-center justify-center rounded-full bg-white shadow-md">
            <Video className="size-6 text-ob-blue" />
          </span>
          <span className="text-sm font-bold text-blue-800">10 soniyalik video/ovoz yozish</span>
        </button>
      )}

      {phase === "loading" && (
        <div className="flex flex-col items-center justify-center gap-3 py-10">
          <Loader2 className="size-8 animate-spin text-ob-purple" />
          <p className="text-sm font-semibold text-ob-purple">AI signallarni tahlil qilmoqda...</p>
        </div>
      )}

      {phase === "done" && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 rounded-2xl bg-muted/40 p-3.5">
            <Sparkles className="size-4 text-ob-purple shrink-0" />
            <p className="text-xs text-muted-foreground">
              Bugungi holat avvalgi kunlar bilan solishtirildi.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {babyDailyCheckSignals.map((s) => {
              const colors = RISK_COLORS[s.status];
              return (
                <div
                  key={s.label}
                  className="flex items-center justify-between rounded-xl border border-border/70 px-3.5 py-2.5"
                >
                  <span className="text-sm font-semibold">{s.label}</span>
                  <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold", colors.bgSoft, colors.text)}>
                    {s.value}
                  </span>
                </div>
              );
            })}
          </div>

          <Badge variant={overall} className="w-fit gap-1.5 px-4 py-1.5 text-sm">
            {overall === "green" ? <CheckCircle2 className="size-4" /> : <Sparkles className="size-4" />}
            {overall === "green" ? "Barqaror" : "O'zgarish bor"}
          </Badge>

          <Button variant="outline" size="sm" onClick={() => setPhase("idle")} className="w-fit">
            Qayta tekshirish
          </Button>
        </div>
      )}
    </Card>
  );
}
