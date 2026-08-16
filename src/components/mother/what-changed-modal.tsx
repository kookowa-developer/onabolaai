"use client";

import { Sparkles, TrendingUp } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { whatChangedData } from "@/lib/mock-data";
import { RISK_COLORS } from "@/lib/types";

export function WhatChangedModal({ children }: { children: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <Badge variant="yellow" className="w-fit mb-1">
            <TrendingUp className="size-3.5" />
            Nima o&apos;zgardi?
          </Badge>
          <DialogTitle>{whatChangedData.periodLabel}</DialogTitle>
          <DialogDescription>AI so&apos;nggi kunlardagi ko&apos;rsatkichlarni solishtirdi.</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-2.5">
          {whatChangedData.changes.map((c) => {
            const colors = RISK_COLORS[c.tone];
            return (
              <div
                key={c.label}
                className="flex items-center justify-between rounded-2xl border border-border/70 bg-muted/40 px-4 py-3"
              >
                <span className="text-sm font-semibold">{c.label}</span>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${colors.bgSoft} ${colors.text}`}>
                  {c.change}
                </span>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-ob-purple-light/60 p-4">
          <div className="flex items-center gap-2 text-ob-purple">
            <Sparkles className="size-4" />
            <p className="text-sm font-bold">AI izohi</p>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">{whatChangedData.aiComment}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
