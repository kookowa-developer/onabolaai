"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, TrafficCone } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  symptomConversations,
  symptomFollowUps,
  symptomFollowUpOptions,
} from "@/lib/mock-data";
import type { RiskLevel } from "@/lib/types";
import { RISK_LABEL } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SymptomChatModal({
  symptom,
  open,
  onOpenChange,
}: {
  symptom: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  if (!symptom) return null;

  const convo = symptomConversations[symptom] ?? symptomConversations["Boshqa"];
  const isDone = step >= symptomFollowUps.length;

  const resultRisk: RiskLevel =
    answers.filter((a) => a.toLowerCase().includes("ha") || a.toLowerCase().includes("sezilarli")).length >= 2
      ? "yellow"
      : "green";

  function selectAnswer(opt: string) {
    setAnswers((prev) => [...prev, opt]);
    setStep((s) => s + 1);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <Badge className="w-fit mb-1">
            <Sparkles className="size-3.5" />
            AI Dugona
          </Badge>
          <DialogTitle>{symptom}</DialogTitle>
          <DialogDescription>Sun&apos;iy intellekt yordamida holatingizni birga baholaymiz.</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3">
          {convo.map((m, i) => (
            <ChatBubble key={i} role={m.role} text={m.text} />
          ))}

          <AnimatePresence mode="wait">
            {!isDone ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-2.5"
              >
                <ChatBubble role="ai" text={symptomFollowUps[step]} />
                <div className="flex flex-wrap gap-2 pl-1">
                  {symptomFollowUpOptions[step].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => selectAnswer(opt)}
                      className="rounded-full border-2 border-ob-purple-light bg-white px-3.5 py-1.5 text-sm font-semibold text-ob-purple transition-colors hover:bg-ob-purple-light"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={cn(
                  "mt-1 rounded-2xl border-2 p-4",
                  resultRisk === "yellow"
                    ? "border-amber-200 bg-ob-yellow-light/60"
                    : "border-emerald-200 bg-ob-green-light/60"
                )}
              >
                <div className="flex items-center gap-2">
                  <TrafficCone className={cn("size-5", resultRisk === "yellow" ? "text-amber-600" : "text-emerald-600")} />
                  <p className="font-bold">
                    Tavsiya darajasi: {RISK_LABEL[resultRisk]}
                  </p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {resultRisk === "yellow"
                    ? "Bu tashxis emas — sizning javoblaringiz asosida qo'shimcha kuzatuv tavsiya etiladi. Belgi kuchaysa yoki davom etsa, shifokoringiz bilan bog'laning."
                    : "Bu tashxis emas — hozircha jiddiy signal aniqlanmadi. Holatni kuzatishda davom eting va o'zgarish sezsangiz, qayta xabar bering."}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button size="sm" onClick={() => onOpenChange(false)}>
                    Tushunarli, rahmat
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => onOpenChange(false)}>
                    Shifokorga yuborish
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ChatBubble({ role, text }: { role: "user" | "ai"; text: string }) {
  if (role === "user") {
    return (
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-gradient-to-br from-ob-purple to-ob-pink px-4 py-2.5 text-sm font-medium text-white shadow-sm">
        {text}
      </div>
    );
  }
  return (
    <div className="mr-auto flex max-w-[90%] items-start gap-2">
      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-ob-purple-light">
        <Sparkles className="size-3.5 text-ob-purple" />
      </span>
      <div className="rounded-2xl rounded-tl-md bg-muted px-4 py-2.5 text-sm font-medium">{text}</div>
    </div>
  );
}
