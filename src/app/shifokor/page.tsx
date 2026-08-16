"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/shared/dashboard-header";
import { DoctorSidebar } from "@/components/doctor/doctor-sidebar";
import { TodayStats } from "@/components/doctor/today-stats";
import { PatientList } from "@/components/doctor/patient-list";
import { AlertsFeed } from "@/components/doctor/alerts-feed";
import { DemoSimulation } from "@/components/doctor/demo-simulation";
import { PatientDetailDialog } from "@/components/doctor/patient-detail-dialog";

export default function ShifokorPaneliPage() {
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);

  return (
    <div className="flex min-h-screen flex-col bg-mesh">
      <DashboardHeader />

      <div className="mx-auto flex w-full max-w-7xl flex-1">
        <DoctorSidebar />

        <main className="flex w-full flex-col gap-8 px-4 py-8 sm:px-6">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Shifokor paneli</h1>
            <p className="mt-1 text-muted-foreground">Bugungi holat</p>
          </div>

          <TodayStats />

          <DemoSimulation />

          <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <PatientList onSelect={setSelectedPatient} />
            <AlertsFeed onSelectPatient={setSelectedPatient} />
          </div>
        </main>
      </div>

      <PatientDetailDialog patientId={selectedPatient} onOpenChange={(o) => !o && setSelectedPatient(null)} />
    </div>
  );
}
