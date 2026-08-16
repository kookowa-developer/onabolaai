"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { RISK_COLORS, RISK_LABEL, RISK_LABEL_SHORT, type RiskLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

const RISK_PERCENT: Record<RiskLevel, number> = { green: 22, yellow: 58, red: 88 };

export function RiskRadar({
  risk,
  size = 260,
  signalsCount,
  className,
}: {
  risk: RiskLevel;
  size?: number;
  signalsCount?: number;
  className?: string;
}) {
  const colors = RISK_COLORS[risk];
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const stroke = size * 0.075;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const target = RISK_PERCENT[risk];
  const offset = circumference - (mounted ? target / 100 : 0) * circumference;

  return (
    <div className={cn("relative flex items-center justify-center", className)} style={{ width: size, height: size }}>
      <div
        className="absolute inset-0 rounded-full animate-pulse-soft"
        style={{
          background: `radial-gradient(circle, ${colors.hex}22 0%, transparent 70%)`,
        }}
      />
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={`radar-grad-${risk}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors.from} />
            <stop offset="100%" stopColor={colors.to} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--muted)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#radar-grad-${risk})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(0.22, 1, 0.36, 1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <motion.span
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className={cn("text-3xl sm:text-4xl font-extrabold tracking-tight", colors.text)}
        >
          {RISK_LABEL_SHORT[risk]}
        </motion.span>
        <span className="mt-1 text-sm font-semibold text-muted-foreground">{RISK_LABEL[risk]}</span>
        {typeof signalsCount === "number" && (
          <span className="mt-3 rounded-full bg-white px-3 py-1 text-xs font-semibold shadow-sm border border-border">
            {signalsCount} ta o&apos;zgarish aniqlandi
          </span>
        )}
      </div>
    </div>
  );
}
