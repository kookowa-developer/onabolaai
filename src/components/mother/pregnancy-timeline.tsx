"use client";

import { useState } from "react";
import { Check, ClipboardList, CalendarClock, FlaskConical, BookOpen } from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { pregnancyStages } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function PregnancyTimeline() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = pregnancyStages.find((s) => s.id === activeId) ?? null;

  return (
    <Card className="rounded-[2rem]">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-ob-purple">Homiladorlik jarnomasi</p>
        <p className="mt-1 text-sm text-muted-foreground">Bosqichni bosib, tafsilotlarni ko&apos;ring.</p>
      </div>

      <div className="relative overflow-x-auto pb-2">
        <div className="relative flex min-w-[640px] items-start justify-between gap-1 px-2">
          <div className="absolute left-6 right-6 top-5 h-1 rounded-full bg-muted" />
          <div
            className="absolute left-6 top-5 h-1 rounded-full bg-gradient-to-r from-ob-mint to-ob-purple transition-all duration-700"
            style={{
              width: `calc(${(pregnancyStages.findIndex((s) => s.status === "current") / (pregnancyStages.length - 1)) * 100}% - 12px)`,
            }}
          />
          {pregnancyStages.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveId(s.id)}
              className="relative z-10 flex w-24 flex-col items-center gap-2 text-center"
            >
              <span
                className={cn(
                  "flex size-10 items-center justify-center rounded-full border-4 font-bold text-xs transition-all",
                  s.status === "done" &&
                    "border-ob-mint bg-ob-mint text-white",
                  s.status === "current" &&
                    "border-ob-purple bg-white text-ob-purple ring-4 ring-ob-purple-light animate-pulse-soft",
                  s.status === "upcoming" && "border-border bg-white text-muted-foreground"
                )}
              >
                {s.status === "done" ? <Check className="size-4" /> : s.label.match(/\d+/)?.[0] ?? ""}
              </span>
              <span
                className={cn(
                  "text-xs font-semibold leading-tight",
                  s.status === "current" ? "text-ob-purple" : "text-foreground"
                )}
              >
                {s.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActiveId(null)}>
        <DialogContent className="sm:max-w-md">
          {active && (
            <>
              <DialogHeader>
                {active.status === "current" && <Badge variant="yellow" className="w-fit mb-1">Joriy bosqich</Badge>}
                <DialogTitle>{active.label}</DialogTitle>
                <DialogDescription>{active.weekRange}</DialogDescription>
              </DialogHeader>

              <p className="text-sm leading-relaxed text-muted-foreground">{active.info}</p>

              <StageList icon={ClipboardList} title="Muhim tekshiruvlar" items={active.checks} />
              <StageList icon={CalendarClock} title="Qabullar" items={active.appointments} />
              {active.labs.length > 0 && (
                <StageList icon={FlaskConical} title="Laboratoriya tahlillari" items={active.labs} />
              )}
              <div className="flex items-start gap-2 rounded-2xl bg-ob-blue-light/50 p-3.5">
                <BookOpen className="mt-0.5 size-4 shrink-0 text-blue-600" />
                <p className="text-xs leading-relaxed text-blue-900">
                  Ta&apos;limiy ma&apos;lumot: har bir bosqichda o&apos;z tanangizni tinglang va o&apos;zgarishlarni
                  OnaBola AI&apos;ga qayd eting.
                </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
}

function StageList({
  icon: Icon,
  title,
  items,
}: {
  icon: React.ElementType;
  title: string;
  items: string[];
}) {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted-foreground">
        <Icon className="size-3.5" />
        {title}
      </p>
      <ul className="mt-2 flex flex-col gap-1.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-ob-purple" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
