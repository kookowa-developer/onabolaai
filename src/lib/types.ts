export type RiskLevel = "green" | "yellow" | "red";

export const RISK_LABEL: Record<RiskLevel, string> = {
  green: "Barqaror",
  yellow: "Kuzatuv kerak",
  red: "Shoshilinch e'tibor",
};

export const RISK_LABEL_SHORT: Record<RiskLevel, string> = {
  green: "YASHIL",
  yellow: "SARIQ",
  red: "QIZIL",
};

export const RISK_COLORS: Record<
  RiskLevel,
  { text: string; bg: string; bgSoft: string; ring: string; hex: string; from: string; to: string }
> = {
  green: {
    text: "text-emerald-700",
    bg: "bg-ob-green",
    bgSoft: "bg-ob-green-light",
    ring: "ring-ob-green/30",
    hex: "#22c55e",
    from: "#4ade80",
    to: "#16a34a",
  },
  yellow: {
    text: "text-amber-700",
    bg: "bg-ob-yellow",
    bgSoft: "bg-ob-yellow-light",
    ring: "ring-ob-yellow/30",
    hex: "#f59e0b",
    from: "#fbbf24",
    to: "#d97706",
  },
  red: {
    text: "text-rose-700",
    bg: "bg-ob-red",
    bgSoft: "bg-ob-red-light",
    ring: "ring-ob-red/30",
    hex: "#ef4444",
    from: "#f87171",
    to: "#dc2626",
  },
};
