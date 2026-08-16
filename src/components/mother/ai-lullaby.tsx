"use client";

import { useEffect, useState } from "react";
import { Play, Pause, Music2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { lullabyOptions } from "@/lib/mock-data";
import { getIcon } from "@/lib/icon-map";
import { cn } from "@/lib/utils";
import { seedFromString, waveformPattern } from "@/lib/waveform";

export function AiLullaby() {
  const [activeId, setActiveId] = useState(lullabyOptions[0].id);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 1));
    }, 400);
    return () => clearInterval(t);
  }, [playing]);

  const active = lullabyOptions.find((l) => l.id === activeId)!;

  return (
    <Card className="rounded-[2rem] bg-gradient-to-br from-[#1e1b3a] to-[#3a1c4d] text-white">
      <div className="flex items-center gap-2">
        <Music2 className="size-4 text-ob-pink" />
        <p className="text-sm font-bold uppercase tracking-wide text-white/80">AI Alla</p>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {lullabyOptions.map((l) => {
          const Icon = getIcon(l.icon);
          const isActive = l.id === activeId;
          return (
            <button
              key={l.id}
              onClick={() => {
                setActiveId(l.id);
                setPlaying(true);
                setProgress(0);
              }}
              className={cn(
                "flex flex-col items-start gap-2 rounded-2xl border p-3.5 text-left transition-colors",
                isActive ? "border-ob-pink/60 bg-white/10" : "border-white/10 hover:bg-white/5"
              )}
            >
              <Icon className={cn("size-4.5", isActive ? "text-ob-pink" : "text-white/70")} />
              <span className="text-xs font-bold leading-tight">{l.title}</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-white/5 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold">{active.title}</p>
            <p className="text-xs text-white/60">{active.desc}</p>
          </div>
          <button
            onClick={() => setPlaying((p) => !p)}
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-ob-pink to-ob-purple shadow-lg"
          >
            {playing ? <Pause className="size-5" /> : <Play className="size-5 ml-0.5" />}
          </button>
        </div>

        <div className="mt-4 flex h-8 items-end gap-[3px]">
          {waveformPattern(40, seedFromString(activeId)).map((h, i) => {
            const played = (i / 40) * 100 < progress;
            return (
              <span
                key={i}
                className={cn(
                  "w-full rounded-full",
                  played ? "bg-ob-pink" : "bg-white/20",
                  playing && "animate-wave"
                )}
                style={{ height: `${h}%`, animationDelay: `${i * 0.03}s` }}
              />
            );
          })}
        </div>
        <p className="mt-2 text-right text-[11px] text-white/50">{active.duration}</p>
      </div>

      <p className="text-center text-[11px] text-white/40">
        Eslatma: bu tinchlantiruvchi audio vosita — tibbiy davolash emas.
      </p>
    </Card>
  );
}
