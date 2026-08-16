"use client";

import { Card } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { babyTimelineEvents } from "@/lib/mock-data";
import { getIcon } from "@/lib/icon-map";
import { cn } from "@/lib/utils";

const TYPE_STYLE: Record<string, string> = {
  milestone: "bg-ob-purple text-white",
  checkup: "bg-ob-blue text-white",
  vaccine: "bg-ob-mint text-white",
  development: "bg-ob-pink text-white",
  unusual: "bg-ob-yellow text-white",
  today: "bg-gradient-to-br from-ob-purple to-ob-pink text-white ring-4 ring-ob-purple-light",
};

export function HealthTimeline() {
  return (
    <Card className="rounded-[2rem]">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-ob-purple">365 kunlik sog&apos;liq xaritasi</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Tug&apos;ilishdan 1 yoshgacha bo&apos;lgan asosiy voqealar.
        </p>
      </div>

      <div className="overflow-x-auto pb-4 pt-6">
        <div className="relative min-w-[1400px] px-4">
          <div className="absolute left-4 right-4 top-5 h-1.5 rounded-full bg-gradient-to-r from-ob-mint via-ob-purple to-ob-pink" />
          <div className="relative flex justify-between">
            {babyTimelineEvents.map((e) => {
              const Icon = getIcon(e.icon);
              const leftPercent = (e.day / 365) * 100;
              return (
                <Popover key={e.day + e.label}>
                  <PopoverTrigger asChild>
                    <button
                      className="absolute top-0 flex -translate-x-1/2 flex-col items-center gap-2"
                      style={{ left: `${leftPercent}%` }}
                    >
                      <span
                        className={cn(
                          "flex size-10 items-center justify-center rounded-full shadow-md transition-transform hover:scale-110",
                          TYPE_STYLE[e.type]
                        )}
                      >
                        <Icon className="size-4.5" />
                      </span>
                      <span className="w-20 text-center text-[11px] font-semibold leading-tight text-muted-foreground">
                        {e.day}-kun
                      </span>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-56">
                    <p className="text-sm font-bold">{e.label}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{e.day}-kun</p>
                    {e.type === "unusual" && (
                      <p className="mt-2 rounded-lg bg-amber-50 p-2 text-[11px] font-semibold text-amber-700">
                        AI belgisi: Birinchi o&apos;zgarish
                      </p>
                    )}
                  </PopoverContent>
                </Popover>
              );
            })}
          </div>
          <div className="h-16" />
        </div>
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
        <Legend color="bg-ob-purple" label="Rivojlanish bosqichi" />
        <Legend color="bg-ob-blue" label="Tibbiy ko'rik" />
        <Legend color="bg-ob-mint" label="Vaksinatsiya" />
        <Legend color="bg-ob-pink" label="Rivojlanish belgisi" />
        <Legend color="bg-ob-yellow" label="Odatiy bo'lmagan holat" />
      </div>
    </Card>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={cn("size-2.5 rounded-full", color)} />
      {label}
    </span>
  );
}
