import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { RoleSwitcher } from "@/components/shared/role-switcher";

export function DashboardHeader({ children }: { children?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/">
          <Logo />
        </Link>
        <div className="flex items-center gap-3">
          {children}
          <RoleSwitcher />
        </div>
      </div>
    </header>
  );
}
