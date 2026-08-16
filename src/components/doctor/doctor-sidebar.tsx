"use client";

import {
  Users,
  AlertTriangle,
  Eye,
  CalendarDays,
  FlaskConical,
  MessageSquare,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { label: "Bemorlar", icon: Users, active: true },
  { label: "Yuqori xavf", icon: AlertTriangle },
  { label: "Kuzatuv", icon: Eye },
  { label: "Qabullar", icon: CalendarDays },
  { label: "Tahlillar", icon: FlaskConical },
  { label: "Xabarlar", icon: MessageSquare },
  { label: "Statistika", icon: BarChart3 },
];

export function DoctorSidebar() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col gap-1 border-r border-border/70 bg-white/60 p-4 lg:flex">
      {items.map((it) => (
        <button
          key={it.label}
          className={cn(
            "flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors",
            it.active
              ? "bg-gradient-to-r from-ob-purple to-ob-pink text-white shadow-md shadow-ob-purple/25"
              : "text-muted-foreground hover:bg-muted"
          )}
        >
          <it.icon className="size-4.5" />
          {it.label}
        </button>
      ))}
    </aside>
  );
}
