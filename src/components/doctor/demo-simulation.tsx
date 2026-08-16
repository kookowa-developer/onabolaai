"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Radar, RotateCcw, Clock3 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { simulationSteps } from "@/lib/mock-data";
import { getIcon } from "@/lib/icon-map";
import { RISK_COLORS } from "@/lib/types";
import { cn } from "@/lib/utils";

export function DemoSimulation() {
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);

  function start() {
    setRunning(true);
    setFinished(false);
    setVisibleSteps(0);
    simulationSteps.forEach((_, i) => {
      setTimeout(() => {
        setVisibleSteps(i + 1);
        if (i === simulationSteps.length - 1) {
          setTimeout(() => {
            setRunning(false);
            setFinished(true);
          }, 500);
        }
      }, (i + 1) * 900);
    });
  }

  function reset() {
    setVisibleSteps(0);
    setFinished(false);
    setRunning(false);
  }

  return (
    <Card className="rounded-[2rem] border-none bg-gradient-to-br from-[#1e1b3a] via-[#2c1b4d] to-[#3a1c4d] text-white">
      <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-white/70">
            <Radar className="size-4 text-ob-pink" />
            Jonli monitoring demo rejimi
          </p>
          <p className="mt-1 text-lg font-bold">AI real vaqtda qanday ishlaydi?</p>
        </div>
        {!running && (
          <Button onClick={start} size="lg" className="shrink-0">
            {finished ? <RotateCcw className="size-4" /> : <Radar className="size-4" />}
            {finished ? "Qayta ishga tushirish" : "AI monitoringni ishga tushirish"}
          </Button>
        )}
      </div>

      {visibleSteps > 0 && (
        <div className="flex flex-col gap-2.5">
          <AnimatePresence>
            {simulationSteps.slice(0, visibleSteps).map((s, i) => {
              const Icon = getIcon(s.icon);
              const colors = RISK_COLORS[s.tone];
              const isLast = i === visibleSteps - 1;
              return (
                <motion.div
                  key={s.text}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35 }}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3",
                    isLast && running && "ring-2 ring-ob-pink/50"
                  )}
                >
                  <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-full", colors.bgSoft)}>
                    <Icon className={cn("size-4", colors.text)} />
                  </span>
                  <p className="text-sm font-semibold">
                    Qadam {i + 1}: {s.text}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {finished && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 rounded-2xl bg-white/10 p-4"
        >
          <Clock3 className="size-5 shrink-0 text-ob-pink" />
          <p className="text-sm font-semibold">
            Birinchi signal <span className="text-ob-pink font-bold">3 kun oldin</span> boshlangan.
          </p>
        </motion.div>
      )}

      {finished && (
        <button onClick={reset} className="self-center text-xs font-semibold text-white/50 hover:text-white/80">
          Demo holatini tozalash
        </button>
      )}
    </Card>
  );
}
