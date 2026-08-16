import { DashboardHeader } from "@/components/shared/dashboard-header";
import { BabyStatusCard } from "@/components/baby/baby-status-card";
import { CryAnalysis } from "@/components/baby/cry-analysis";
import { DailyCheck } from "@/components/baby/daily-check";
import { HealthTimeline } from "@/components/baby/health-timeline";
import { babyProfile } from "@/lib/mock-data";

export default function BolaPaneliPage() {
  return (
    <div className="flex min-h-screen flex-col bg-mesh">
      <DashboardHeader />

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Bolaning paneli 👶</h1>
          <p className="text-muted-foreground">
            <span className="font-semibold text-foreground">{babyProfile.name}</span> &middot;{" "}
            {babyProfile.ageLabel}
          </p>
        </div>

        <BabyStatusCard />

        <div className="grid gap-6 lg:grid-cols-2">
          <CryAnalysis />
          <DailyCheck />
        </div>

        <HealthTimeline />
      </main>
    </div>
  );
}
