import { CalendarDays, MapPin, Bell } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { appointments } from "@/lib/mock-data";

const statusVariant = {
  Tasdiqlangan: "green",
  Kutilmoqda: "yellow",
  Rejalashtirilgan: "blue",
} as const;

export function AppointmentsSection() {
  return (
    <Card className="rounded-[2rem]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <CalendarDays className="size-4 text-ob-purple" />
          <p className="text-sm font-bold uppercase tracking-wide text-ob-purple">Qabullar jadvali</p>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-ob-blue-light px-3 py-1 text-xs font-semibold text-blue-700">
          <Bell className="size-3.5" />
          2 ta eslatma
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {appointments.map((a) => (
          <div
            key={a.id}
            className="flex flex-col gap-2 rounded-2xl border border-border/70 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="flex w-14 shrink-0 flex-col items-center rounded-xl bg-ob-purple-light/60 py-1.5">
                <span className="text-[11px] font-bold text-ob-purple leading-none">{a.date.split("-")[0]}</span>
                <span className="text-[10px] text-ob-purple/80 leading-none mt-0.5">
                  {a.date.split("-")[1]}
                </span>
              </div>
              <div>
                <p className="text-sm font-bold">{a.type}</p>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  {a.time} &middot; <MapPin className="size-3" /> {a.location}
                </p>
                {a.doctor !== "—" && <p className="text-xs text-muted-foreground">{a.doctor}</p>}
              </div>
            </div>
            <Badge variant={statusVariant[a.status]} className="w-fit">
              {a.status}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}
