"use client";

import { TrendingUp, FileSearch } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { RiskRadar } from "@/components/shared/risk-radar";
import { WhatChangedModal } from "@/components/mother/what-changed-modal";
import { currentRiskSignals } from "@/lib/mock-data";
import { getIcon } from "@/lib/icon-map";
import { RISK_COLORS } from "@/lib/types";

export function RiskRadarSection() {
  return (
    <Card className="rounded-[2rem]">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <p className="text-sm font-bold uppercase tracking-wide text-ob-purple">AI Risk Radari</p>
          <p className="text-sm text-muted-foreground max-w-xs text-center sm:text-left">
            AI sizning bazaviy holatingiz asosida real vaqtda tahlil qiladi.
          </p>
        </div>
        <WhatChangedModal>
          <Button variant="secondary" size="sm">
            <TrendingUp className="size-4" />
            Nima o&apos;zgardi?
          </Button>
        </WhatChangedModal>
      </div>

      <div className="flex justify-center py-2">
        <RiskRadar risk="yellow" signalsCount={currentRiskSignals.length} />
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3">
        {currentRiskSignals.map((s) => {
          const Icon = getIcon(s.icon);
          const colors = RISK_COLORS[s.tone];
          return (
            <div
              key={s.label}
              className="flex items-center gap-3 rounded-2xl border border-border/70 bg-muted/30 px-4 py-3"
            >
              <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${colors.bgSoft}`}>
                <Icon className={`size-4.5 ${colors.text}`} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">{s.label}</p>
                <p className="text-xs text-muted-foreground truncate">{s.detail}</p>
              </div>
            </div>
          );
        })}
      </div>

      <DetailAnalysisDialog />
    </Card>
  );
}

function DetailAnalysisDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full">
          <FileSearch className="size-4" />
          Batafsil tahlil
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <Badge variant="yellow" className="w-fit mb-1">
            Kuzatuv kerak
          </Badge>
          <DialogTitle>Batafsil AI tahlili</DialogTitle>
          <DialogDescription>
            Quyidagi ko&apos;rsatkichlar bazaviy holatingizdan chetga chiqdi. Bu tashxis emas.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3">
          {currentRiskSignals.map((s) => {
            const Icon = getIcon(s.icon);
            return (
              <div key={s.label} className="rounded-2xl border border-border/70 p-4">
                <div className="flex items-center gap-2">
                  <Icon className="size-4.5 text-ob-purple" />
                  <p className="font-bold">{s.label}</p>
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Odatiy darajangizga nisbatan {s.detail}. AI buni boshqa ko&apos;rsatkichlar bilan birga kuzatishda davom etadi.
                </p>
              </div>
            );
          })}
        </div>
        <Button className="w-full">Shifokorga yuborish</Button>
      </DialogContent>
    </Dialog>
  );
}
