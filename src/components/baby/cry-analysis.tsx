"use client";

import { useEffect, useState } from "react";
import { Mic, Square, Loader2, Sparkles, Info } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cryAnalysisLabels } from "@/lib/mock-data";
import { getIcon } from "@/lib/icon-map";
import { cn } from "@/lib/utils";
import { waveformPattern } from "@/lib/waveform";

type Phase = "idle" | "recording" | "recorded" | "analyzing" | "done";

const WAVEFORM = waveformPattern(32, 7);

export function CryAnalysis() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (phase !== "recording") return;
    const t = setTimeout(() => {
      setSeconds((s) => {
        const next = s + 1;
        if (next >= 10) setPhase("recorded");
        return next;
      });
    }, 1000);
    return () => clearTimeout(t);
  }, [phase, seconds]);

  function startRecording() {
    setSeconds(0);
    setPhase("recording");
  }

  function analyze() {
    setPhase("analyzing");
    setTimeout(() => setPhase("done"), 1800);
  }

  function reset() {
    setPhase("idle");
    setSeconds(0);
  }

  return (
    <Card className="rounded-[2rem]">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-ob-purple">AI Yig&apos;i tahlili</p>
        <p className="mt-1 text-sm text-muted-foreground">10 soniyalik yig&apos;ini yozing</p>
      </div>

      <div className="flex flex-col items-center gap-5 rounded-2xl bg-gradient-to-br from-ob-purple-light/50 to-ob-pink-light/40 p-6">
        <div className="flex h-16 w-full max-w-sm items-end justify-center gap-1">
          {WAVEFORM.map((h, i) => {
            const active = phase === "recording" || phase === "analyzing";
            return (
              <span
                key={i}
                className={cn(
                  "w-full rounded-full bg-gradient-to-t from-ob-purple to-ob-pink transition-all",
                  active ? "animate-wave" : "opacity-40"
                )}
                style={{ height: `${active ? h : 20}%`, animationDelay: `${i * 0.03}s` }}
              />
            );
          })}
        </div>

        {phase === "idle" && (
          <Button size="lg" onClick={startRecording}>
            <Mic className="size-5" />
            Yozishni boshlash
          </Button>
        )}

        {phase === "recording" && (
          <div className="flex flex-col items-center gap-2">
            <span className="flex size-16 items-center justify-center rounded-full bg-rose-500 text-white shadow-lg animate-pulse-soft">
              <Square className="size-5" fill="currentColor" />
            </span>
            <p className="text-sm font-bold text-rose-600">{seconds} / 10 soniya</p>
          </div>
        )}

        {phase === "recorded" && (
          <Button size="lg" onClick={analyze}>
            <Sparkles className="size-5" />
            Yig&apos;ini tahlil qilish
          </Button>
        )}

        {phase === "analyzing" && (
          <div className="flex items-center gap-2 text-sm font-semibold text-ob-purple">
            <Loader2 className="size-5 animate-spin" />
            AI tahlil qilmoqda...
          </div>
        )}

        {phase === "done" && (
          <Button variant="outline" onClick={reset}>
            Qayta yozish
          </Button>
        )}
      </div>

      {phase === "done" && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-ob-purple" />
            <p className="text-sm font-bold">AI tahlili</p>
          </div>
          <p className="text-sm text-muted-foreground">
            Bolaning ovozida odatdagidan farqli pattern kuzatildi. Ehtimoliy sabablar quyidagicha taqsimlandi:
          </p>
          <div className="flex flex-col gap-3">
            {cryAnalysisLabels.map((l) => {
              const Icon = getIcon(l.icon);
              return (
                <div key={l.label}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <Icon className="size-3.5 text-ob-purple" />
                      {l.label}
                    </span>
                    <span className="font-bold text-ob-purple">{l.value}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-ob-purple to-ob-pink transition-all duration-1000"
                      style={{ width: `${l.value}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex items-start gap-2 rounded-2xl bg-amber-50 p-3.5">
            <Info className="mt-0.5 size-4 shrink-0 text-amber-600" />
            <p className="text-xs leading-relaxed text-amber-900">
              Bu AI taxmini, aniq sababni faqat tibbiy baholash aniqlaydi.
            </p>
          </div>
        </div>
      )}
    </Card>
  );
}
