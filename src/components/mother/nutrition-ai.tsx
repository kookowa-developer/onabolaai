"use client";

import { useRef, useState } from "react";
import { Camera, Sparkles, Loader2, HelpCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { nutritionToday, nutritionTips } from "@/lib/mock-data";
import { getIcon } from "@/lib/icon-map";

export function NutritionAi() {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [preview, setPreview] = useState<string | null>(null);
  const [showTips, setShowTips] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setStatus("loading");
    setTimeout(() => setStatus("done"), 1600);
  }

  return (
    <Card className="rounded-[2rem]">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-ob-purple">Ovqatlanish AI</p>
        <p className="mt-1 text-sm text-muted-foreground">Bugun nima yedim?</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-[1fr_1.3fr]">
        <button
          onClick={() => inputRef.current?.click()}
          className="flex h-40 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-ob-mint/40 bg-ob-mint-light/30 text-center transition-colors hover:bg-ob-mint-light/50 overflow-hidden relative"
        >
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="Yuklangan taom" className="absolute inset-0 size-full object-cover" />
          ) : (
            <>
              <Camera className="size-7 text-ob-mint" />
              <span className="text-sm font-bold text-teal-800">Taom rasmini yuklang</span>
            </>
          )}
          {status === "loading" && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
              <Loader2 className="size-6 animate-spin text-white" />
            </div>
          )}
          <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
        </button>

        <div>
          <p className="text-sm font-bold mb-2.5">Bugungi ovqatlanish</p>
          <div className="grid grid-cols-2 gap-2">
            {nutritionToday.map((n) => {
              const Icon = getIcon(n.icon);
              return (
                <div
                  key={n.label}
                  className="flex items-center gap-2 rounded-xl bg-muted/50 px-3 py-2"
                >
                  <Icon className="size-4 text-ob-mint shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold truncate">{n.label}</p>
                    <p className="text-[11px] text-muted-foreground">{n.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
          {status === "done" && (
            <p className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <Sparkles className="size-3.5" />
              AI rasmni tanidi: sabzavot + oqsil aniqlandi
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <button
          onClick={() => setShowTips((v) => !v)}
          className="flex items-center gap-2 rounded-2xl bg-ob-purple-light/50 px-4 py-3 text-left text-sm font-semibold text-ob-purple transition-colors hover:bg-ob-purple-light"
        >
          <HelpCircle className="size-4" />
          Bugun nimani yegim kelayotganini bilmayapman
        </button>
        {showTips && (
          <ul className="flex flex-col gap-2 rounded-2xl bg-muted/40 p-4">
            {nutritionTips.map((tip) => (
              <li key={tip} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Sparkles className="mt-0.5 size-3.5 shrink-0 text-ob-purple" />
                {tip}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}
