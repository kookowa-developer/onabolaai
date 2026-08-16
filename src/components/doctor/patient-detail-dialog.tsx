"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RiskRadar } from "@/components/shared/risk-radar";
import { RiskTrajectoryChart } from "@/components/shared/risk-trajectory-chart";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  Sparkles,
  TrendingUp,
  Eye,
  CalendarPlus,
  Phone,
  Send,
  Stethoscope,
} from "lucide-react";
import {
  patients,
  aiPatientSummary,
  patientLabTrend,
  patientWeightTrend,
  appointments,
  currentRiskSignals,
  whatChangedData,
} from "@/lib/mock-data";
import { RISK_LABEL, type RiskLevel } from "@/lib/types";
import { getIcon } from "@/lib/icon-map";

const RISK_BADGE: Record<RiskLevel, "green" | "yellow" | "red"> = {
  green: "green",
  yellow: "yellow",
  red: "red",
};

export function PatientDetailDialog({
  patientId,
  onOpenChange,
}: {
  patientId: string | null;
  onOpenChange: (open: boolean) => void;
}) {
  const [note, setNote] = useState("");
  const [actionDone, setActionDone] = useState<string | null>(null);
  const patient = patients.find((p) => p.id === patientId);

  if (!patient) {
    return (
      <Dialog open={false} onOpenChange={onOpenChange}>
        <DialogContent />
      </Dialog>
    );
  }

  return (
    <Dialog open={!!patientId} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <Avatar className="size-12">
              <AvatarFallback className={`bg-gradient-to-br ${patient.avatarColor} text-white text-base`}>
                {patient.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <DialogTitle>{patient.name}</DialogTitle>
              <DialogDescription>
                {patient.week} hafta + {patient.day} kun &middot; {patient.age} yosh
              </DialogDescription>
            </div>
            <Badge variant={RISK_BADGE[patient.risk]} className="ml-auto">
              {RISK_LABEL[patient.risk]}
            </Badge>
          </div>
        </DialogHeader>

        <Tabs defaultValue="umumiy">
          <TabsList>
            <TabsTrigger value="umumiy">Umumiy</TabsTrigger>
            <TabsTrigger value="trendlar">Trendlar</TabsTrigger>
            <TabsTrigger value="tarix">Tarix va baho</TabsTrigger>
          </TabsList>

          <TabsContent value="umumiy" className="flex flex-col gap-5">
            <div className="flex flex-col items-center gap-4 rounded-2xl bg-muted/30 p-5 sm:flex-row sm:justify-between">
              <RiskRadar risk={patient.risk} size={150} />
              <div className="flex-1">
                <p className="text-xs font-bold uppercase tracking-wide text-ob-purple">So&apos;nggi simptomlar</p>
                <p className="mt-1 text-sm font-semibold">{patient.latestChange}</p>
                <div className="mt-3 grid gap-1.5">
                  {currentRiskSignals.map((s) => {
                    const Icon = getIcon(s.icon);
                    return (
                      <p key={s.label} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Icon className="size-3.5 text-ob-purple" />
                        {s.label} — {s.detail}
                      </p>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-700">
                <TrendingUp className="size-3.5" />
                Nima o&apos;zgardi? &middot; Birinchi signal 4 kun oldin
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {whatChangedData.changes.map((c) => (
                  <span key={c.label} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-amber-800 shadow-sm">
                    {c.label} {c.change}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-ob-purple-light/50 p-4">
              <p className="flex items-center gap-1.5 text-sm font-bold text-ob-purple">
                <Sparkles className="size-4" />
                AI qisqa xulosa
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">{aiPatientSummary}</p>
            </div>
          </TabsContent>

          <TabsContent value="trendlar" className="flex flex-col gap-5">
            <div>
              <p className="mb-2 text-sm font-bold">Xavf yo&apos;nalishi</p>
              <RiskTrajectoryChart height={180} />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <MiniTrendChart title="Qon bosimi trendi" data={patientLabTrend} color="#ef4444" />
              <MiniTrendChart title="Vazn trendi" data={patientWeightTrend} color="#3b82f6" />
            </div>
          </TabsContent>

          <TabsContent value="tarix" className="flex flex-col gap-5">
            <div>
              <p className="mb-2 text-sm font-bold">Qabullar tarixi</p>
              <div className="flex flex-col gap-2">
                {appointments.slice(0, 3).map((a) => (
                  <div key={a.id} className="flex items-center justify-between rounded-xl border border-border/70 px-3.5 py-2.5 text-sm">
                    <span className="font-semibold">{a.type}</span>
                    <span className="text-xs text-muted-foreground">
                      {a.date} &middot; {a.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 flex items-center gap-1.5 text-sm font-bold">
                <Stethoscope className="size-4 text-ob-purple" />
                Shifokor bahosi
              </p>
              <Textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Bemor holati bo'yicha izoh yozing..."
                className="min-h-24"
              />
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex flex-wrap gap-2 border-t border-border/70 pt-4">
          <ActionButton
            icon={Eye}
            label="Kuzatuvga olish"
            done={actionDone === "watch"}
            onClick={() => setActionDone("watch")}
          />
          <ActionButton
            icon={CalendarPlus}
            label="Qabul belgilash"
            done={actionDone === "appt"}
            onClick={() => setActionDone("appt")}
          />
          <ActionButton
            icon={Phone}
            label="Bemor bilan bog'lanish"
            done={actionDone === "call"}
            onClick={() => setActionDone("call")}
          />
          <ActionButton
            icon={Send}
            label="Xabar yuborish"
            done={actionDone === "message"}
            onClick={() => setActionDone("message")}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ActionButton({
  icon: Icon,
  label,
  done,
  onClick,
}: {
  icon: React.ElementType;
  label: string;
  done: boolean;
  onClick: () => void;
}) {
  return (
    <Button size="sm" variant={done ? "secondary" : "outline"} onClick={onClick}>
      <Icon className="size-4" />
      {done ? "Bajarildi ✓" : label}
    </Button>
  );
}

function MiniTrendChart({
  title,
  data,
  color,
}: {
  title: string;
  data: { day: string; value: number }[];
  color: string;
}) {
  const gradId = `mtc-${title.replace(/[^a-zA-Z0-9]+/g, "-")}`;

  return (
    <div className="rounded-2xl border border-border/70 p-3.5">
      <p className="mb-1 text-xs font-bold text-muted-foreground">{title}</p>
      <div className="h-28">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.3} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="4 6" />
            <XAxis dataKey="day" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
            <YAxis hide domain={["dataMin - 2", "dataMax + 2"]} />
            <Tooltip contentStyle={{ borderRadius: 12, fontSize: 11 }} />
            <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2} fill={`url(#${gradId})`} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
