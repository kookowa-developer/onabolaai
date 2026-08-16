import { CalendarHeart } from "lucide-react";
import { DashboardHeader } from "@/components/shared/dashboard-header";
import { AiCompanion } from "@/components/mother/ai-companion";
import { RiskRadarSection } from "@/components/mother/risk-radar-section";
import { RiskTrajectorySection } from "@/components/mother/risk-trajectory-section";
import { PregnancyTimeline } from "@/components/mother/pregnancy-timeline";
import { HealthMonitoringGrid } from "@/components/mother/health-monitoring-grid";
import { MotherIntuition } from "@/components/mother/mother-intuition";
import { NutritionAi } from "@/components/mother/nutrition-ai";
import { AppointmentsSection } from "@/components/mother/appointments-section";
import { AiLullaby } from "@/components/mother/ai-lullaby";
import { motherProfile } from "@/lib/mock-data";
import { formatUzDate } from "@/lib/format";

export default function OnaPaneliPage() {
  return (
    <div className="flex min-h-screen flex-col bg-mesh">
      <DashboardHeader />

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Salom, {motherProfile.name}! 👋
          </h1>
          <p className="text-muted-foreground">
            <span className="font-semibold text-foreground">
              {motherProfile.week} haftalik homiladorsiz
            </span>{" "}
            &middot; kun {motherProfile.day}
          </p>
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <CalendarHeart className="size-4 text-ob-pink" />
            Taxminiy tug&apos;ruq sanasi: {formatUzDate(motherProfile.dueDate)}
          </p>
        </div>

        <AiCompanion />

        <div className="grid gap-6 lg:grid-cols-2">
          <RiskRadarSection />
          <RiskTrajectorySection />
        </div>

        <PregnancyTimeline />

        <HealthMonitoringGrid />

        <div className="grid gap-6 lg:grid-cols-2">
          <MotherIntuition />
          <NutritionAi />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <AppointmentsSection />
          <AiLullaby />
        </div>
      </main>
    </div>
  );
}
