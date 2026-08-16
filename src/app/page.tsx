import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  BrainCircuit,
  TrafficCone,
  Search,
  TrendingUp,
  Stethoscope,
  XCircle,
  HeartHandshake,
  Baby,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/shared/logo";
import { RiskRadar } from "@/components/shared/risk-radar";

const problems = [
  {
    text: "Real vaqt monitoringi yetarli emas",
    detail: "Ona va bola holati faqat qabul paytida tekshiriladi, orada kuzatuv bo'shlig'i qoladi.",
  },
  {
    text: "Tahlil va o'zgarishlar kech aniqlanadi",
    detail: "Kichik, ammo muhim o'zgarishlar ko'pincha belgi kuchaygandan keyingina sezilib qoladi.",
  },
  {
    text: "Yuqori xavfli holatlar vaqtida ajratilmaydi",
    detail: "Shifokorlar barcha bemorlarni bir xil e'tibor bilan kuzata olmaydi.",
  },
];

const solutions = [
  { icon: BrainCircuit, title: "AI tahlil", desc: "Ona va bolaning individual bazaviy holatini o'rganadi." },
  { icon: TrafficCone, title: "Risk svetafori", desc: "GREEN / YELLOW / RED — holatni bir qarashda tushuning." },
  { icon: Search, title: "“Nima o'zgardi?”", desc: "AI so'nggi kunlardagi o'zgarishlarni oddiy tilda tushuntiradi." },
  { icon: TrendingUp, title: "Xavf yo'nalishi", desc: "Birinchi signal qachon boshlanganini aniqlaydi." },
  { icon: Stethoscope, title: "Shifokorga avtomatik signal", desc: "Kerak bo'lganda tegishli mutaxassisga ulanadi." },
];

const flow = [
  { label: "Ona ma'lumoti", icon: HeartHandshake },
  { label: "AI tahlili", icon: BrainCircuit },
  { label: "O'zgarish aniqlandi", icon: Search },
  { label: "Risk radari", icon: TrafficCone },
  { label: "Keyingi qadam", icon: ArrowRight },
  { label: "Shifokor", icon: Stethoscope },
];

const roleCards = [
  {
    href: "/ona",
    icon: HeartHandshake,
    title: "Ona paneli",
    desc: "AI dugona, risk radari, homiladorlik jarnomasi va sog'liq kuzatuvi.",
    color: "from-ob-pink to-ob-purple",
  },
  {
    href: "/bola",
    icon: Baby,
    title: "Bola paneli",
    desc: "Yig'i tahlili, kunlik holat va 365 kunlik sog'liq xaritasi.",
    color: "from-ob-mint to-ob-blue",
  },
  {
    href: "/shifokor",
    icon: Stethoscope,
    title: "Shifokor paneli",
    desc: "Bemorlar ro'yxati, xavf signallari va real vaqt monitoring.",
    color: "from-ob-blue to-ob-purple",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-white/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#muammo" className="text-sm font-semibold text-muted-foreground hover:text-foreground">
              Muammo
            </a>
            <a href="#yechim" className="text-sm font-semibold text-muted-foreground hover:text-foreground">
              Yechim
            </a>
            <a href="#panellar" className="text-sm font-semibold text-muted-foreground hover:text-foreground">
              Panellar
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
              <Link href="/ona">Demo ko&apos;rish</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/ona">
                Tizimga kirish
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-mesh px-4 pt-14 pb-20 sm:px-6 sm:pt-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-ob-pink-light/70 blur-3xl animate-blob"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 top-40 size-80 rounded-full bg-ob-blue-light/70 blur-3xl animate-blob"
          style={{ animationDelay: "2s" }}
        />
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <Badge variant="default" className="mb-6 bg-white shadow-sm border border-ob-purple-light">
              <Sparkles className="size-3.5 text-ob-purple" />
              Ona va bola salomatligi uchun AI platforma
            </Badge>
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Ona va bola uchun <span className="text-gradient-brand">AI hamroh.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Muammo paydo bo&apos;lgach emas, xavfli o&apos;zgarish boshlanganda sezadi.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href="/ona">
                  Demo ko&apos;rish
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/ona">Tizimga kirish</Link>
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-ob-mint" />
                Tashxis qo&apos;ymaydi — erta signal beradi
              </div>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-md items-center justify-center">
            <div className="absolute -top-6 -left-4 rounded-2xl border border-border/70 bg-white px-4 py-3 shadow-xl animate-float">
              <p className="text-xs font-semibold text-muted-foreground">Bola harakati</p>
              <p className="text-sm font-bold text-ob-purple">Odatdagidek ✓</p>
            </div>
            <div
              className="absolute -bottom-4 -right-2 rounded-2xl border border-border/70 bg-white px-4 py-3 shadow-xl animate-float"
              style={{ animationDelay: "1.5s" }}
            >
              <p className="text-xs font-semibold text-muted-foreground">Birinchi signal</p>
              <p className="text-sm font-bold text-amber-600">4 kun oldin</p>
            </div>
            <Card className="w-full items-center rounded-[2rem] border-white/60 bg-white/90 py-10 shadow-2xl shadow-ob-purple/10">
              <RiskRadar risk="yellow" size={230} signalsCount={3} />
              <p className="text-center text-sm text-muted-foreground px-6">
                AI Sizning va bolangizning bazaviy holatini o&apos;rganib, o&apos;zgarishlarni erta aniqlaydi.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section id="muammo" className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Bugungi muammo</h2>
            <p className="mt-3 text-muted-foreground">
              An&apos;anaviy nazorat tizimlari o&apos;zgarishlarni kech aniqlaydi.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {problems.map((p) => (
              <Card key={p.text} className="border-rose-100 bg-rose-50/40">
                <XCircle className="size-8 text-rose-500" />
                <div>
                  <p className="font-bold leading-snug">{p.text}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{p.detail}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section id="yechim" className="bg-mesh px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">OnaBola AI yechimi</h2>
            <p className="mt-3 text-muted-foreground">
              Doimiy o&apos;rganuvchi AI + erta ogohlantirish + shifokor bilan bog&apos;lanish.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {solutions.map((s) => (
              <Card key={s.title} className="items-start gap-3 hover:-translate-y-1 transition-transform">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-ob-purple-light to-ob-pink-light">
                  <s.icon className="size-5 text-ob-purple" />
                </span>
                <div>
                  <p className="font-bold">{s.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </Card>
            ))}
          </div>

          {/* FLOW */}
          <Card className="mt-14 overflow-x-auto rounded-[2rem] py-8">
            <div className="flex min-w-[720px] items-center justify-between gap-2 px-2">
              {flow.map((f, i) => (
                <div key={f.label} className="flex items-center gap-2">
                  <div className="flex flex-col items-center gap-2 text-center w-28">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-ob-purple to-ob-pink text-white shadow-md shadow-ob-purple/30">
                      <f.icon className="size-5" />
                    </span>
                    <span className="text-xs font-semibold leading-tight">{f.label}</span>
                  </div>
                  {i < flow.length - 1 && (
                    <ArrowRight className="size-4 shrink-0 text-ob-purple/40" />
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* ROLES */}
      <section id="panellar" className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Uchta rolni sinab ko&apos;ring</h2>
            <p className="mt-3 text-muted-foreground">Demo rejimida istalgan panelga kirishingiz mumkin.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {roleCards.map((r) => (
              <Link key={r.href} href={r.href} className="group">
                <Card className="h-full justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-ob-purple/10">
                  <div>
                    <span
                      className={`flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br ${r.color} text-white shadow-md`}
                    >
                      <r.icon className="size-6" />
                    </span>
                    <p className="mt-4 text-xl font-bold">{r.title}</p>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-ob-purple">
                    Kirish
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border/70 px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Logo />
          <p className="text-center text-xs text-muted-foreground max-w-md">
            OnaBola AI tashxis qo&apos;ymaydi. Platforma faqat erta signal, kuzatuv va tavsiyalar beradi —
            yakuniy qarorni shifokor qabul qiladi. Barcha ma&apos;lumotlar demo maqsadida.
          </p>
        </div>
      </footer>
    </div>
  );
}
