"use client";

import { useState } from "react";
import { Sparkles, ArrowRight, Wand2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { symptomOptions } from "@/lib/mock-data";
import { SymptomChatModal } from "@/components/mother/symptom-chat-modal";

export function AiCompanion() {
  const [text, setText] = useState("");
  const [activeSymptom, setActiveSymptom] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  function openWith(symptom: string) {
    setActiveSymptom(symptom);
    setOpen(true);
  }

  function submitFreeText(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    openWith("Boshqa");
    setText("");
  }

  return (
    <Card className="relative overflow-hidden rounded-[2rem] border-none bg-gradient-to-br from-ob-purple via-[#7c3aed] to-ob-pink p-8 text-white shadow-xl shadow-ob-purple/25 sm:p-10">
      <div aria-hidden className="pointer-events-none absolute -right-10 -top-16 size-56 rounded-full bg-white/10 blur-2xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-16 left-1/3 size-64 rounded-full bg-white/10 blur-2xl" />

      <div className="relative flex items-center gap-2">
        <span className="flex size-9 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
          <Wand2 className="size-4.5" />
        </span>
        <p className="text-sm font-bold uppercase tracking-wide text-white/80">AI Dugonangiz</p>
      </div>

      <h2 className="relative mt-4 max-w-lg text-2xl font-extrabold leading-snug sm:text-3xl">
        Holatingizni oddiy tilda ayting. Men sizga keyingi qadamni tushuntiraman.
      </h2>

      <form onSubmit={submitFreeText} className="relative mt-7 flex flex-col gap-3 sm:flex-row">
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Masalan: pastki qornim sanchib qolyapti..."
          className="h-14 flex-1 rounded-2xl border-none bg-white/95 px-5 text-base text-foreground shadow-lg placeholder:text-muted-foreground/70"
        />
        <Button type="submit" size="lg" variant="soft" className="text-ob-purple">
          Yuborish
          <ArrowRight className="size-4" />
        </Button>
      </form>

      <div className="relative mt-6 flex flex-wrap gap-2.5">
        {symptomOptions.map((s) => (
          <button
            key={s}
            onClick={() => openWith(s)}
            className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
          >
            {s}
          </button>
        ))}
      </div>

      <p className="relative mt-6 flex items-center gap-1.5 text-xs text-white/70">
        <Sparkles className="size-3.5" />
        AI Dugona tashxis qo&apos;ymaydi — u faqat kuzatuv va tavsiya beradi.
      </p>

      <SymptomChatModal symptom={activeSymptom} open={open} onOpenChange={setOpen} />
    </Card>
  );
}
