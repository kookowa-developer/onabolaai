"use client";

import { useState } from "react";
import { Search, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { patients } from "@/lib/mock-data";
import { RISK_LABEL, type RiskLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

const RISK_BADGE: Record<RiskLevel, "green" | "yellow" | "red"> = {
  green: "green",
  yellow: "yellow",
  red: "red",
};

const filters: { label: string; value: RiskLevel | "all" }[] = [
  { label: "Barchasi", value: "all" },
  { label: "Yuqori xavf", value: "red" },
  { label: "Kuzatuv", value: "yellow" },
  { label: "Barqaror", value: "green" },
];

export function PatientList({ onSelect }: { onSelect: (id: string) => void }) {
  const [filter, setFilter] = useState<RiskLevel | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = patients
    .filter((p) => (filter === "all" ? true : p.risk === filter))
    .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => {
      const order = { red: 0, yellow: 1, green: 2 };
      return order[a.risk] - order[b.risk];
    });

  return (
    <Card className="rounded-[2rem]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-bold uppercase tracking-wide text-ob-purple">Bemorlar ro&apos;yxati</p>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Bemorni qidirish..."
            className="pl-10"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
              filter === f.value
                ? "bg-ob-purple text-white"
                : "bg-muted text-muted-foreground hover:bg-ob-purple-light/60"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2.5">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="flex flex-col gap-3 rounded-2xl border border-border/70 p-4 transition-colors hover:bg-muted/30"
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-3 min-w-0">
                <Avatar className="shrink-0">
                  <AvatarFallback className={cn("bg-gradient-to-br text-white", p.avatarColor)}>
                    {p.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="font-bold leading-tight truncate">{p.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {p.week} hafta + {p.day} kun
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <Badge variant={RISK_BADGE[p.risk]}>{RISK_LABEL[p.risk]}</Badge>
                <Button size="sm" variant="secondary" onClick={() => onSelect(p.id)}>
                  Ko&apos;rish
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-1 border-t border-border/60 pt-2.5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted-foreground">{p.latestChange}</p>
              <p className="flex items-center gap-1 text-[11px] text-muted-foreground/70 shrink-0">
                <Clock className="size-3" />
                {p.lastUpdate}
              </p>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">Bemor topilmadi.</p>
        )}
      </div>
    </Card>
  );
}
