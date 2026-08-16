import type { RiskLevel } from "./types";

// ---------- MOTHER ----------

export const motherProfile = {
  name: "Dilfuza",
  fullName: "Dilfuza Abdiyeva",
  week: 28,
  day: 3,
  dueDate: "2026-11-02",
  age: 27,
};

export const riskTrajectory: { day: string; value: number; risk: RiskLevel }[] = [
  { day: "1", value: 18, risk: "green" },
  { day: "2", value: 20, risk: "green" },
  { day: "3", value: 19, risk: "green" },
  { day: "4", value: 24, risk: "green" },
  { day: "5", value: 34, risk: "yellow" },
  { day: "6", value: 38, risk: "yellow" },
  { day: "7", value: 36, risk: "yellow" },
  { day: "8", value: 41, risk: "yellow" },
  { day: "9", value: 45, risk: "yellow" },
  { day: "10", value: 43, risk: "yellow" },
  { day: "11", value: 48, risk: "yellow" },
  { day: "12", value: 52, risk: "yellow" },
  { day: "13", value: 55, risk: "yellow" },
  { day: "14", value: 58, risk: "yellow" },
];

export const firstSignalDayIndex = 4; // index into riskTrajectory (0-based) -> "4 kun oldin"

export const currentRiskSignals = [
  { icon: "droplet", label: "Qon bosimi", detail: "odatdagidan yuqori", tone: "yellow" as RiskLevel },
  { icon: "waves", label: "Shish", detail: "kuchaygan", tone: "yellow" as RiskLevel },
  { icon: "brain", label: "Bosh og'rig'i", detail: "yangi belgi", tone: "yellow" as RiskLevel },
];

export const whatChangedData = {
  periodLabel: "So'nggi 7 kunda 3 ta sezilarli o'zgarish aniqlandi.",
  changes: [
    { label: "Qon bosimi", change: "↑ 12%", tone: "yellow" as RiskLevel },
    { label: "Uyqudagi o'zgarish", change: "↑ sifat pasaydi", tone: "yellow" as RiskLevel },
    { label: "Shish", change: "yangi signal", tone: "yellow" as RiskLevel },
  ],
  aiComment:
    "Bu o'zgarishlar birgalikda qo'shimcha tibbiy nazoratni talab qilishi mumkin. Bu tashxis emas — shifokoringiz bilan maslahatlashishni tavsiya qilamiz.",
};

export const pregnancyStages = [
  {
    id: "t1",
    label: "1-trimestr",
    weekRange: "1–13-hafta",
    status: "done" as const,
    checks: ["Umumiy qon tahlili", "Qorincha UZI", "Vitaminlar rejasi"],
    appointments: ["Akusher-ginekolog ko'rigi — bajarildi"],
    labs: ["TORCH infeksiyalar tahlili", "Qon guruhi va rezus omili"],
    info: "Homiladorlikning birinchi bosqichi — asosiy organlar shakllanadi. Ko'ngil aynishi va charchoq odatiy holat.",
  },
  {
    id: "t2",
    label: "2-trimestr",
    weekRange: "14–27-hafta",
    status: "done" as const,
    checks: ["Anatomik UZI", "Glyukoza testi", "Bola harakatini kuzatish boshlanadi"],
    appointments: ["Rejalashtirilgan UZI — bajarildi"],
    labs: ["Qand tahlili (GDM skrining)", "Temir darajasi"],
    info: "Bu davrda ko'pchilik ayollar o'zini yaxshi his qiladi. Bolaning birinchi harakatlari sezila boshlaydi.",
  },
  {
    id: "w28",
    label: "28-hafta",
    weekRange: "Joriy holat",
    status: "current" as const,
    checks: ["Qon bosimini kuzatish", "Shish nazorati", "Bola harakati kundaligi"],
    appointments: ["Akusher-ginekolog — 3 kundan so'ng", "Laboratoriya tahlili — rejalashtirilgan"],
    labs: ["Umumiy qon tahlili", "Siydik tahlili"],
    info: "3-trimestr boshlanmoqda. Qon bosimi va shishni kuzatish ayniqsa muhim davr.",
  },
  {
    id: "w32",
    label: "32-hafta",
    weekRange: "Rejalashtirilgan",
    status: "upcoming" as const,
    checks: ["UZI (o'sish dinamikasi)", "Yurak faoliyatini tekshirish"],
    appointments: ["Akusher-ginekolog ko'rigi"],
    labs: ["Qon tahlili"],
    info: "Bola tez sur'atda vazn oshira boshlaydi. Muntazam nazorat tavsiya etiladi.",
  },
  {
    id: "w36",
    label: "36-hafta",
    weekRange: "Rejalashtirilgan",
    status: "upcoming" as const,
    checks: ["Tug'ruqqa tayyorgarlik ko'rigi", "Bola holatini baholash"],
    appointments: ["Akusher-ginekolog", "Patronaj hamshira tashrifi"],
    labs: ["Umumiy tahlillar to'plami"],
    info: "Tug'ruqqa tayyorgarlik davri. Tug'ruqxona va zarur buyumlar ro'yxatini tayyorlash tavsiya etiladi.",
  },
  {
    id: "birth",
    label: "Tug'ruq",
    weekRange: "~40-hafta",
    status: "upcoming" as const,
    checks: ["Tug'ruq belgilarini kuzatish"],
    appointments: ["Tug'ruqxona bilan aloqa"],
    labs: [],
    info: "Taxminiy tug'ruq sanasi yaqinlashmoqda. OnaBola AI tug'ruqdan so'ng avtomatik ravishda 'Bola paneli'ga o'tadi.",
  },
];

export type HealthMetric = {
  id: string;
  label: string;
  icon: string;
  current: string;
  previous: string;
  unit?: string;
  trend: "up" | "down" | "flat";
  status: RiskLevel;
  chart: number[];
};

export const healthMetrics: HealthMetric[] = [
  {
    id: "bp",
    label: "Qon bosimi",
    icon: "droplet",
    current: "132/86",
    previous: "118/76",
    trend: "up",
    status: "yellow",
    chart: [118, 120, 119, 122, 128, 130, 132],
  },
  {
    id: "weight",
    label: "Vazn",
    icon: "scale",
    current: "68.4 kg",
    previous: "68.0 kg",
    trend: "up",
    status: "green",
    chart: [66.8, 67.1, 67.4, 67.8, 68.0, 68.2, 68.4],
  },
  {
    id: "labs",
    label: "Tahlillar",
    icon: "flask-conical",
    current: "Me'yorda",
    previous: "Me'yorda",
    trend: "flat",
    status: "green",
    chart: [1, 1, 1, 1, 1, 1, 1],
  },
  {
    id: "temp",
    label: "Harorat",
    icon: "thermometer",
    current: "36.6°C",
    previous: "36.7°C",
    trend: "flat",
    status: "green",
    chart: [36.6, 36.7, 36.6, 36.6, 36.7, 36.6, 36.6],
  },
  {
    id: "sleep",
    label: "Uyqu",
    icon: "moon",
    current: "5.8 soat",
    previous: "7.2 soat",
    trend: "down",
    status: "yellow",
    chart: [7.4, 7.2, 7.0, 6.5, 6.1, 5.9, 5.8],
  },
  {
    id: "nutrition",
    label: "Ovqatlanish",
    icon: "salad",
    current: "Balansli",
    previous: "Balansli",
    trend: "flat",
    status: "green",
    chart: [1, 1, 1, 1, 1, 1, 1],
  },
  {
    id: "water",
    label: "Suv ichish",
    icon: "cup-soda",
    current: "1.6 L",
    previous: "2.1 L",
    trend: "down",
    status: "yellow",
    chart: [2.2, 2.1, 2.0, 1.9, 1.8, 1.7, 1.6],
  },
  {
    id: "movement",
    label: "Bola harakati",
    icon: "baby",
    current: "8 marta/soat",
    previous: "11 marta/soat",
    trend: "down",
    status: "yellow",
    chart: [12, 11, 11, 10, 9, 8, 8],
  },
];

export const symptomOptions = [
  "Qornim og'riyapti",
  "Boshim og'riyapti",
  "Shish paydo bo'ldi",
  "Bola kam qimirladi",
  "Qon bosimim o'zgardi",
  "Boshqa",
];

export type ChatMessage = { role: "user" | "ai"; text: string };

export const symptomConversations: Record<string, ChatMessage[]> = {
  "Qornim og'riyapti": [
    { role: "user", text: "Pastki qornim sanchib qolyapti." },
    { role: "ai", text: "Xavotir olmang. Avval bir nechta muhim belgini aniqlaymiz." },
  ],
  "Boshim og'riyapti": [
    { role: "user", text: "Boshim bir necha soatdan beri og'riyapti." },
    { role: "ai", text: "Tushunarli. Bir nechta savol orqali holatni aniqroq baholaymiz." },
  ],
  "Shish paydo bo'ldi": [
    { role: "user", text: "Oyoqlarimda shish sezyapman." },
    { role: "ai", text: "Yaxshi kuzatgansiz. Keling, buni birgalikda tahlil qilamiz." },
  ],
  "Bola kam qimirladi": [
    { role: "user", text: "Bugun bola odatdagidan kamroq qimirladi." },
    { role: "ai", text: "Buni jiddiy qabul qilamiz. Bir nechta savolga javob bering." },
  ],
  "Qon bosimim o'zgardi": [
    { role: "user", text: "O'lchov asbobim qon bosimi biroz yuqori ko'rsatdi." },
    { role: "ai", text: "Rahmat, buni qayd etamiz. Aniqlik uchun savol beraman." },
  ],
  "Boshqa": [
    { role: "user", text: "O'zimni odatdagidek his qilmayapman." },
    { role: "ai", text: "Xavotir olmang, birgalikda aniqlab olamiz." },
  ],
};

export const symptomFollowUps = [
  "Og'riq / belgi qachondan beri davom etyapti?",
  "Qayta-qayta takrorlanyaptimi?",
  "Qon yoki suyuqlik kelmadimi?",
  "Bola harakati odatdagidekmi?",
];

export const symptomFollowUpOptions = [
  ["Bir necha daqiqadan", "Bir necha soatdan", "Kechadan beri"],
  ["Yo'q, bir marta", "Ha, vaqti-vaqti bilan", "Ha, tez-tez"],
  ["Yo'q", "Ozgina", "Ha, sezilarli"],
  ["Ha, odatdagidek", "Biroz kamroq", "Sezmadim"],
];

export const nutritionToday = [
  { icon: "salad", label: "Sabzavot", value: "3 porsiya" },
  { icon: "drumstick", label: "Oqsil", value: "2 porsiya" },
  { icon: "milk", label: "Sut mahsulotlari", value: "1 porsiya" },
  { icon: "apple", label: "Meva", value: "2 porsiya" },
];

export const nutritionTips = [
  "Suv iste'molini oshiring — bugun atigi 1.6 L ichgansiz.",
  "Temir miqdori yuqori taomlarni (isfanoq, mosh) qo'shishga harakat qiling.",
  "Kechki ovqatni yengil tutish uyqu sifatini yaxshilashi mumkin.",
];

export const appointments = [
  {
    id: "a1",
    type: "Akusher-ginekolog",
    date: "19-avgust",
    time: "10:30",
    location: "Oilaviy Poliklinika №4",
    doctor: "Dr. Kamola Yusupova",
    status: "Tasdiqlangan" as const,
  },
  {
    id: "a2",
    type: "UZI",
    date: "22-avgust",
    time: "14:00",
    location: "Perinatal markaz",
    doctor: "Dr. Aziz Nazarov",
    status: "Tasdiqlangan" as const,
  },
  {
    id: "a3",
    type: "Laboratoriya",
    date: "25-avgust",
    time: "09:00",
    location: "OnaBola Laboratoriyasi",
    doctor: "—",
    status: "Kutilmoqda" as const,
  },
  {
    id: "a4",
    type: "Patronaj",
    date: "29-avgust",
    time: "12:00",
    location: "Uyda tashrif",
    doctor: "Hamshira Nodira",
    status: "Rejalashtirilgan" as const,
  },
  {
    id: "a5",
    type: "Massaj / tavsiya etilgan xizmat",
    date: "1-sentyabr",
    time: "16:30",
    location: "OnaBola Wellness",
    doctor: "Terapevt Malika",
    status: "Rejalashtirilgan" as const,
  },
];

export const lullabyOptions = [
  { id: "calm", icon: "heart", title: "Tinchlanish", desc: "Yurak urishini sekinlashtiruvchi ohang", duration: "8:00" },
  { id: "sleep", icon: "moon", title: "Uxlash", desc: "Chuqur uyqu uchun yumshoq musiqa", duration: "30:00" },
  { id: "baby", icon: "baby", title: "Bola uchun sokin musiqa", desc: "Qorindagi chaqaloq uchun ohang", duration: "12:00" },
  { id: "rest", icon: "leaf", title: "Ona uchun dam olish", desc: "Nafas olish mashqi bilan uyg'unlashgan musiqa", duration: "10:00" },
];

export const intuitionOptions = [
  "Bola odatdagidek emas",
  "O'zimni boshqacha his qilyapman",
  "Aniq nima ekanini bilmayman",
];

// ---------- BABY ----------

export const babyProfile = {
  name: "Sardor",
  ageLabel: "6 oy 12 kun",
  birthDate: "2026-02-04",
  status: "YAXSHI" as const,
};

export const babyMetrics = [
  { id: "feed", label: "Emish", icon: "milk", value: "6 marta", sub: "bugun", status: "green" as RiskLevel },
  { id: "sleep", label: "Uyqu", icon: "moon", value: "14.5 soat", sub: "bugun", status: "green" as RiskLevel },
  { id: "weight", label: "Vazn", icon: "scale", value: "7.8 kg", sub: "+120 g", status: "green" as RiskLevel },
  { id: "temp", label: "Harorat", icon: "thermometer", value: "36.7°C", sub: "me'yorda", status: "green" as RiskLevel },
  { id: "urine", label: "Siydik", icon: "droplets", value: "6 marta", sub: "bugun", status: "green" as RiskLevel },
  { id: "stool", label: "Najas", icon: "circle-dot", value: "2 marta", sub: "odatdagidek", status: "green" as RiskLevel },
  { id: "activity", label: "Faollik", icon: "activity", value: "Yuqori", sub: "bugun", status: "green" as RiskLevel },
  { id: "development", label: "Rivojlanish", icon: "brain-circuit", value: "Yosh me'yorida", sub: "6 oylik bosqich", status: "green" as RiskLevel },
];

export const cryAnalysisLabels = [
  { label: "Ochlik ehtimoli", value: 62, icon: "milk" },
  { label: "Noqulaylik ehtimoli", value: 18, icon: "frown" },
  { label: "Uyqu ehtiyoji", value: 12, icon: "moon" },
  { label: "Gaz / qorin bezovtaligi ehtimoli", value: 8, icon: "wind" },
];

export const babyDailyCheckSignals = [
  { label: "Faollik", value: "Odatdagidek", status: "green" as RiskLevel },
  { label: "Ovoz ohangi", value: "Barqaror", status: "green" as RiskLevel },
  { label: "Kayfiyat kuzatuvi", value: "Xotirjam", status: "green" as RiskLevel },
  { label: "Emish patterni", value: "Odatdagidek", status: "green" as RiskLevel },
  { label: "Uyqu o'zgarishi", value: "Kichik o'zgarish", status: "yellow" as RiskLevel },
];

export const babyTimelineEvents = [
  { day: 3, label: "Tug'ilish", type: "milestone", icon: "sparkles" },
  { day: 14, label: "Birinchi tibbiy ko'rik", type: "checkup", icon: "stethoscope" },
  { day: 30, label: "1 oylik vaksinatsiya", type: "vaccine", icon: "syringe" },
  { day: 60, label: "2 oylik vaksinatsiya", type: "vaccine", icon: "syringe" },
  { day: 90, label: "Birinchi tabassum kuzatildi", type: "development", icon: "smile" },
  { day: 120, label: "4 oylik vaksinatsiya", type: "vaccine", icon: "syringe" },
  { day: 150, label: "Uyqu patternida o'zgarish", type: "unusual", icon: "alert-triangle" },
  { day: 182, label: "Bugungi kun — 6 oy 12 kun", type: "today", icon: "map-pin" },
  { day: 210, label: "Qo'shimcha ovqatlanish boshlanishi", type: "milestone", icon: "utensils" },
  { day: 270, label: "6 oylik vaksinatsiya", type: "vaccine", icon: "syringe" },
  { day: 365, label: "1 yoshlik katta tekshiruv", type: "checkup", icon: "cake" },
];

// ---------- DOCTOR ----------

export type Patient = {
  id: string;
  name: string;
  week: number;
  day: number;
  risk: RiskLevel;
  latestChange: string;
  lastUpdate: string;
  age: number;
  phone: string;
  avatarColor: string;
};

export const patients: Patient[] = [
  {
    id: "p1",
    name: "Dilfuza Abdiyeva",
    week: 28,
    day: 3,
    risk: "yellow",
    latestChange: "Qon bosimi ↑, yangi bosh og'rig'i",
    lastUpdate: "12 daqiqa oldin",
    age: 27,
    phone: "+998 90 123 45 67",
    avatarColor: "from-ob-purple to-ob-pink",
  },
  {
    id: "p2",
    name: "Munisa Rahimova",
    week: 24,
    day: 1,
    risk: "green",
    latestChange: "O'zgarish aniqlanmadi",
    lastUpdate: "1 soat oldin",
    age: 24,
    phone: "+998 91 234 56 78",
    avatarColor: "from-ob-mint to-ob-blue",
  },
  {
    id: "p3",
    name: "Sevinch Ismoilova",
    week: 32,
    day: 5,
    risk: "red",
    latestChange: "Shish kuchaygan, bola harakati kamaygan",
    lastUpdate: "4 daqiqa oldin",
    age: 30,
    phone: "+998 93 345 67 89",
    avatarColor: "from-ob-red to-ob-pink",
  },
  {
    id: "p4",
    name: "Gulnoza Tosheva",
    week: 16,
    day: 2,
    risk: "green",
    latestChange: "Barqaror trend",
    lastUpdate: "3 soat oldin",
    age: 22,
    phone: "+998 94 456 78 90",
    avatarColor: "from-ob-blue to-ob-purple",
  },
  {
    id: "p5",
    name: "Zarina Qodirova",
    week: 35,
    day: 0,
    risk: "yellow",
    latestChange: "Uyqu sifati pasaygan",
    lastUpdate: "40 daqiqa oldin",
    age: 29,
    phone: "+998 95 567 89 01",
    avatarColor: "from-ob-pink to-ob-purple",
  },
  {
    id: "p6",
    name: "Madina Ergasheva",
    week: 20,
    day: 4,
    risk: "green",
    latestChange: "Barcha ko'rsatkichlar me'yorda",
    lastUpdate: "5 soat oldin",
    age: 26,
    phone: "+998 97 678 90 12",
    avatarColor: "from-ob-mint to-ob-pink",
  },
  {
    id: "p7",
    name: "Shahnoza Yoqubova",
    week: 30,
    day: 2,
    risk: "yellow",
    latestChange: "Qon bosimi biroz yuqori",
    lastUpdate: "2 soat oldin",
    age: 31,
    phone: "+998 99 789 01 23",
    avatarColor: "from-ob-purple to-ob-blue",
  },
  {
    id: "p8",
    name: "Nilufar Xolova",
    week: 12,
    day: 6,
    risk: "green",
    latestChange: "Birinchi trimestr yakunlanmoqda",
    lastUpdate: "6 soat oldin",
    age: 25,
    phone: "+998 90 890 12 34",
    avatarColor: "from-ob-blue to-ob-mint",
  },
];

export const doctorTodayStats = {
  totalPatients: 12,
  highRisk: 3,
  needsMonitoring: 5,
  stable: 4,
};

export const doctorAlerts = [
  {
    id: "al1",
    level: "red" as RiskLevel,
    text: "Sevinch Ismoilovaning xavf signallari kuchaymoqda.",
    time: "4 daqiqa oldin",
    patientId: "p3",
  },
  {
    id: "al2",
    level: "yellow" as RiskLevel,
    text: "Dilfuza Abdiyevadan yangi simptom qaydi kelib tushdi.",
    time: "12 daqiqa oldin",
    patientId: "p1",
  },
  {
    id: "al3",
    level: "yellow" as RiskLevel,
    text: "Zarina Qodirovaning uyqu sifati pasaymoqda.",
    time: "40 daqiqa oldin",
    patientId: "p5",
  },
  {
    id: "al4",
    level: "green" as RiskLevel,
    text: "Munisa Rahimova bilan barcha ko'rsatkichlar barqaror.",
    time: "1 soat oldin",
    patientId: "p2",
  },
];

export const aiPatientSummary =
  "Bemorning so'nggi 7 kunida 3 ta sezilarli o'zgarish kuzatildi. Qon bosimi trendi yuqorilagan. Shish qayd etilgan. Bosh og'rig'i yangi signal sifatida kiritilgan. Bu tashxis emas — qo'shimcha tibbiy baholash tavsiya etiladi.";

export const patientLabTrend = [
  { day: "1-hafta", value: 118 },
  { day: "2-hafta", value: 120 },
  { day: "3-hafta", value: 122 },
  { day: "4-hafta", value: 126 },
  { day: "5-hafta", value: 129 },
  { day: "6-hafta", value: 131 },
  { day: "7-hafta", value: 132 },
];

export const patientWeightTrend = [
  { day: "1-hafta", value: 64.2 },
  { day: "2-hafta", value: 65.0 },
  { day: "3-hafta", value: 65.6 },
  { day: "4-hafta", value: 66.3 },
  { day: "5-hafta", value: 67.1 },
  { day: "6-hafta", value: 67.8 },
  { day: "7-hafta", value: 68.4 },
];

export const simulationSteps = [
  { icon: "check-circle", tone: "green" as RiskLevel, text: "Bemor holati barqaror" },
  { icon: "activity", tone: "yellow" as RiskLevel, text: "Qon bosimida o'zgarish aniqlandi" },
  { icon: "plus-circle", tone: "yellow" as RiskLevel, text: "Yangi simptom qayd etildi" },
  { icon: "brain-circuit", tone: "yellow" as RiskLevel, text: "AI bir nechta signalni birlashtirdi" },
  { icon: "alert-triangle", tone: "yellow" as RiskLevel, text: "Kuzatuv kerak" },
];
