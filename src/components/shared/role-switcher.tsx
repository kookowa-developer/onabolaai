"use client";

import { useRouter, usePathname } from "next/navigation";
import { Users, HeartHandshake, Baby, Stethoscope } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const roles = [
  { value: "/ona", label: "Ona paneli", icon: HeartHandshake },
  { value: "/bola", label: "Bola paneli", icon: Baby },
  { value: "/shifokor", label: "Shifokor paneli", icon: Stethoscope },
];

export function RoleSwitcher({ className }: { className?: string }) {
  const router = useRouter();
  const pathname = usePathname();

  const current =
    roles.find((r) => pathname.startsWith(r.value))?.value ?? "/ona";

  return (
    <Select
      value={current}
      onValueChange={(value) => router.push(value)}
    >
      <SelectTrigger className={className}>
        <Users className="size-4 text-ob-purple" />
        <span className="hidden sm:inline text-xs text-muted-foreground font-medium mr-0.5">
          Demo rolini tanlash:
        </span>
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end">
        {roles.map((r) => (
          <SelectItem key={r.value} value={r.value}>
            <r.icon className="size-4 text-ob-purple" />
            {r.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
