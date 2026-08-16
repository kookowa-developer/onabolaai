"use client";

import { useState } from "react";
import { HeartHandshake, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { intuitionOptions } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function MotherIntuition() {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <Card className="rounded-[2rem] bg-gradient-to-br from-ob-pink-light/60 to-white">
      <div className="flex items-center gap-2">
        <span className="flex size-9 items-center justify-center rounded-xl bg-ob-pink-light">
          <HeartHandshake className="size-4.5 text-ob-pink" />
        </span>
        <p className="text-sm font-bold uppercase tracking-wide text-ob-pink">Ona sezgisi</p>
      </div>

      <Dialog
        open={open}
        onOpenChange={(o) => {
          setOpen(o);
          if (!o) {
            setSubmitted(false);
            setSelected(null);
          }
        }}
      >
        <DialogTrigger asChild>
          <button className="rounded-2xl border-2 border-dashed border-ob-pink/30 bg-white/70 px-5 py-4 text-left text-base font-bold text-foreground transition-colors hover:bg-white">
            Bugun ichimda nimadir boshqacha...
          </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          {!submitted ? (
            <>
              <DialogHeader>
                <DialogTitle>Nimani sezyapsiz?</DialogTitle>
                <DialogDescription>
                  Bu tashxis emas — sizning sezgingiz qo&apos;shimcha kuzatuv signali sifatida qayd etiladi.
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-2">
                {intuitionOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setSelected(opt)}
                    className={cn(
                      "rounded-2xl border-2 px-4 py-3 text-left text-sm font-semibold transition-colors",
                      selected === opt
                        ? "border-ob-pink bg-ob-pink-light/60 text-ob-pink"
                        : "border-border hover:border-ob-pink/30"
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              <Button disabled={!selected} onClick={() => setSubmitted(true)}>
                Signalni yuborish
              </Button>
            </>
          ) : (
            <div className="flex flex-col items-center gap-3 py-4 text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-ob-green-light">
                <CheckCircle2 className="size-7 text-emerald-600" />
              </span>
              <p className="font-bold">Rahmat, qayd etildi</p>
              <p className="text-sm text-muted-foreground">
                Bu signal boshqa ma&apos;lumotlar bilan birga AI tahliliga qo&apos;shildi. Kuzatuvni davom ettiramiz.
              </p>
              <Button size="sm" variant="secondary" onClick={() => setOpen(false)}>
                Yopish
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
}
