import { useState, type ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { MarketingShell } from "@/components/MarketingShell";
import { usePageMeta } from "@/lib/usePageMeta";
import { useLanguage, useTranslate, type TranslationValue } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { invokeEdgeFunction } from "@/lib/supabaseClient";

type Translate = ReturnType<typeof useTranslate>;

type HeroBadge = {
  id: string;
  title: TranslationValue;
  subtitle?: TranslationValue;
  className: string;
};

const heroBadges: HeroBadge[] = [
  {
    id: "ai-tutor",
    title: { en: "AI Tutor", bn: "এআই টিউটর" },
    className: "left-0 top-8 sm:-left-4 sm:top-12",
  },
  {
    id: "coverage",
    title: { en: "Class 6-8", bn: "ক্লাস ৬-৮" },
    subtitle: { en: "Syllabus Coverage", bn: "সিলেবাস কভারেজ" },
    className: "right-0 top-12 sm:-right-4 sm:top-16",
  },
  {
    id: "roles",
    title: { en: "Student and Parent", bn: "শিক্ষার্থী ও অভিভাবক" },
    subtitle: { en: "Learning Roles", bn: "শেখার ভূমিকা" },
    className: "left-4 bottom-20 sm:-left-8 sm:bottom-24",
  },
  {
    id: "tracking",
    title: { en: "Weekly Tracking", bn: "সাপ্তাহিক ট্র্যাকিং" },
    subtitle: { en: "Progress insights", bn: "অগ্রগতির ইনসাইট" },
    className: "right-8 bottom-32 sm:-right-8 sm:bottom-36",
  },
];

const heroStats = [
  { value: "2.5K +", label: { en: "Active Students", bn: "সক্রিয় শিক্ষার্থী" } },
  { value: "98%", label: { en: "Satisfaction", bn: "সন্তুষ্টি" } },
];

type AssistCard = {
  id: string;
  title: TranslationValue;
  subtitle: TranslationValue;
  icon: string;
};

const assistCards: AssistCard[] = [
  {
    id: "math",
    title: { en: "Solve Math Problem", bn: "গণিত সমস্যা সমাধান" },
    subtitle: { en: "Help me understand algebraic equations", bn: "বীজগণিতের সমীকরণ বুঝতে সাহায্য করুন" },
    icon: "📊",
  },
  {
    id: "science",
    title: { en: "Science Concept", bn: "বিজ্ঞান ধারণা" },
    subtitle: { en: "Explain photosynthesis step by step", bn: "ফটোসিন্থেসিস ধাপে ধাপে ব্যাখ্যা করুন" },
    icon: "🧪",
  },
  {
    id: "grammar",
    title: { en: "Grammar Help", bn: "ব্যাকরণ সহায়তা" },
    subtitle: { en: "Teach me about verb tenses", bn: "ক্রিয়ার কাল সম্পর্কে শেখান" },
    icon: "✍️",
  },
  {
    id: "study",
    title: { en: "Study Tips", bn: "পড়াশোনার টিপস" },
    subtitle: { en: "How to prepare for exams effectively", bn: "পরীক্ষার জন্য কার্যকরভাবে প্রস্তুতি নিন" },
    icon: "🎓",
  },
];

type SubjectCard = {
  id: string;
  title: TranslationValue;
  tag: TranslationValue;

};

const subjectDescription = {
  en: "Structured chapters, lesson notes, and quick checks.",
  bn: "গোছানো অধ্যায়, লেসন নোট এবং দ্রুত যাচাই।",
};

const subjectCards: SubjectCard[] = [
  { id: "bangla", title: { en: "Bangla", bn: "বাংলা" }, tag: { en: "Language", bn: "ভাষা" } },
  { id: "ict", title: { en: "ICT", bn: "আইসিটি" }, tag: { en: "Tech", bn: "প্রযুক্তি" } },
  { id: "biology", title: { en: "Biology", bn: "জীববিজ্ঞান" }, tag: { en: "STEM", bn: "স্টেম" } },
  { id: "english", title: { en: "English", bn: "ইংরেজি" }, tag: { en: "Language", bn: "ভাষা" } },
  { id: "business", title: { en: "Business Studies", bn: "ব্যবসায় শিক্ষা" }, tag: { en: "Commerce", bn: "বাণিজ্য" } },
  { id: "chemistry", title: { en: "Chemistry", bn: "রসায়ন" }, tag: { en: "STEM", bn: "স্টেম" } },
  { id: "math", title: { en: "Mathematics", bn: "গণিত" }, tag: { en: "Core", bn: "মূল" } },
  { id: "physics", title: { en: "Physics", bn: "পদার্থবিজ্ঞান" }, tag: { en: "STEM", bn: "স্টেম" } },
];

type SectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </section>
  );
}

function HeroBadgeItem({ badge, t, index }: { badge: HeroBadge; t: Translate; index: number }) {
  return (
    <motion.div
      className={cn(
        "absolute hidden items-center justify-center rounded-2xl bg-[#9FB7DD]/80 px-3 py-2 text-center text-sm font-semibold text-black shadow-md backdrop-blur-md lg:flex",
        badge.className
      )}
      animate={{ y: [0, -10, 0] }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
        delay: index * 0.7,
      }}
    >
      <div>
        <div>{t(badge.title)}</div>
        {badge.subtitle && <div className="text-xs font-normal">{t(badge.subtitle)}</div>}
      </div>
    </motion.div>
  );
}

function HeroBadgeStack({ t }: { t: Translate }) {
  return (
    <div className="mt-6 flex flex-wrap justify-center gap-3 lg:hidden">
      {heroBadges.map((badge) => (
        <div
          key={`${badge.id}-stack`}
          className="rounded-xl bg-[#9FB7DD]/80 px-3 py-2 text-center text-sm font-semibold text-black shadow-sm backdrop-blur-sm"
        >
          <div>{t(badge.title)}</div>
          {badge.subtitle && <div className="font-normal">{t(badge.subtitle)}</div>}
        </div>
      ))}
    </div>
  );
}

function HeroVisual({ t }: { t: Translate }) {
  return (
    <div className="animate-hero-up-delay-1 relative mx-auto w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl">
      <div className="relative">
        <img
          src="/figma/hero-illustration.png"
          alt={t({ en: "Student learning illustration", bn: "শিক্ষার্থী শেখার ইলাস্ট্রেশন" })}
          className="w-full"
          loading="eager"
        />

        {heroBadges.map((badge, index) => (
          <HeroBadgeItem key={badge.id} badge={badge} t={t} index={index} />
        ))}
      </div>

      <HeroBadgeStack t={t} />
    </div>
  );
}

function HeroSection({ t }: { t: Translate }) {
  return (
    <section id="home" className="relative overflow-hidden w-full">
      <svg
        className="pointer-events-none absolute bottom-0 left-0 z-0 w-full h-32 sm:h-48 lg:h-72 object-cover"
        viewBox="0 0 1728 321"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="wave-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B66B1" />
            <stop offset="100%" stopColor="#B1DBFE" />
          </linearGradient>
        </defs>
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M0 104.892L21.6 92.8864C44.64 80.8804 89.28 56.8684 132.48 38.8594C177.12 20.8505 221.76 8.84449 266.4 2.8415C309.6 -3.16149 354.24 -3.16149 398.88 38.8594C443.52 80.8804 486.72 164.922 531.36 188.934C576 212.946 620.64 176.928 665.28 140.91C708.48 104.892 753.12 68.8744 797.76 68.8744C842.4 68.8744 885.6 104.892 930.24 110.895C974.88 116.898 1019.52 92.8864 1062.72 74.8774C1107.36 56.8684 1152 44.8624 1196.64 86.8834C1241.28 128.904 1284.48 224.952 1329.12 212.946C1373.76 200.94 1418.4 80.8804 1461.6 56.8684C1506.24 32.8565 1550.88 104.892 1595.52 122.901C1638.72 140.91 1683.36 104.892 1706.4 86.8834L1728 68.8744V321H1706.4C1683.36 321 1638.72 321 1595.52 321C1550.88 321 1506.24 321 1461.6 321C1418.4 321 1373.76 321 1329.12 321C1284.48 321 1241.28 321 1196.64 321C1152 321 1107.36 321 1062.72 321C1019.52 321 974.88 321 930.24 321C885.6 321 842.4 321 797.76 321C753.12 321 708.48 321 665.28 321C620.64 321 576 321 531.36 321C486.72 321 443.52 321 398.88 321C354.24 321 309.6 321 266.4 321C221.76 321 177.12 321 132.48 321C89.28 321 44.64 321 21.6 321H0V104.892Z"
          fill="url(#wave-gradient)"
        />
      </svg>
      <div className="relative z-10">
        <Section className="pt-10 pb-24 sm:pt-16 sm:pb-32 lg:pt-20 lg:pb-36">
          <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-8 lg:gap-10">
            <div className="max-w-3xl text-center md:text-left mt-4 lg:mt-8">
              <h1 className="animate-hero-up text-3xl font-bold leading-tight text-transparent sm:text-4xl md:text-5xl lg:text-[54px] bg-[linear-gradient(180deg,_#000000_0%,_#060BF7_60%)] bg-clip-text">
                {t({ en: "Learn Smarter,", bn: "আরও স্মার্টভাবে শিখুন," })}
                <br />
                {t({ en: "Not Harder", bn: "কঠোরভাবে নয়" })}
              </h1>
              <p className="animate-hero-up-delay-1 mt-4 max-w-2xl text-sm leading-relaxed text-black sm:text-[15px] lg:text-base">
                {t({
                  en: "HomeSchool turns study time into a clear journey with lessons, quizzes, and progress insights for students, parents, and schools.",
                  bn: "HomeSchool পড়াশোনার সময়কে স্পষ্ট একটি যাত্রায় রূপ দেয়—লেসন, কুইজ ও অগ্রগতির তথ্য দিয়ে শিক্ষার্থী, অভিভাবক ও স্কুলের জন্য।",
                })}
              </p>
              <div className="animate-hero-up-delay-2 mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
                <Link to="/signup" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="h-10 w-full rounded-full bg-[#060BF7] px-4 text-sm font-semibold text-white shadow-none hover:bg-[#060BF7]/90 sm:w-auto md:h-11 md:px-5 md:text-base"
                  >
                    {t({ en: "Start Learning Free", bn: "বিনামূল্যে শেখা শুরু করুন" })}
                  </Button>
                </Link>
                <Link to="/pricing" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="h-10 w-full rounded-full bg-[#F3AB36] px-4 text-sm font-semibold text-black shadow-none hover:bg-[#f0a529] sm:w-auto md:h-11 md:px-5 md:text-base"
                  >
                    {t({ en: "Try Homeschool AI Tutor", bn: "হোমস্কুল এআই টিউটর চেষ্টা করুন" })}
                  </Button>
                </Link>
              </div>
              <div className="animate-hero-up-delay-2 mt-5 flex flex-wrap justify-center gap-4 text-center md:justify-start md:text-left">
                {heroStats.map((stat) => (
                  <div key={stat.value}>
                    <div className="text-base font-semibold text-black sm:text-lg">{stat.value}</div>
                    <div className="text-sm font-medium text-black sm:text-[15px]">{t(stat.label)}</div>
                  </div>
                ))}
              </div>
            </div>

            <HeroVisual t={t} />
          </div>
        </Section>
      </div>
    </section>
  );
}

function AssistSection({ t }: { t: Translate }) {
  return (
    <section className="py-12 sm:py-16">
      <Section id="ai-tutor" className="max-w-5xl scroll-mt-20">
        <div className="mb-4 space-y-2 text-center">
          <h2 className="text-xl font-bold text-black sm:text-2xl lg:text-3xl">
            {t({ en: "How can I help you today?", bn: "আজ আমি কীভাবে সাহায্য করতে পারি?" })}
          </h2>
          <p className="text-sm text-black/70 sm:text-[15px]">
            {t({ en: "Your personal AI tutor for all subjects", bn: "সব বিষয়ের জন্য আপনার ব্যক্তিগত এআই টিউটর" })}
          </p>
        </div>

        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {assistCards.map((card) => (
            <div
              key={card.id}
              className="flex items-start gap-3 rounded-2xl bg-white px-3.5 py-3 shadow-[0_6px_18px_rgba(15,23,42,0.06)] ring-1 ring-slate-100 sm:px-4 sm:py-3.5"
            >
              <span className="mt-0.5 text-lg sm:text-xl" aria-hidden="true">
                {card.icon}
              </span>
              <div>
                <div className="text-sm font-semibold text-black sm:text-base">{t(card.title)}</div>
                <div className="text-xs text-slate-600 sm:text-sm">{t(card.subtitle)}</div>
              </div>
            </div>
          ))}
        </div>

        <NctbAsk t={t} />

        <p className="mt-4 text-center text-[11px] text-slate-500 sm:text-xs">
          {t({
            en: "Homeschool AI can make mistakes. Always verify important information",
            bn: "হোমস্কুল এআই ভুল করতে পারে। গুরুত্বপূর্ণ তথ্য যাচাই করুন।",
          })}
        </p>

      </Section>
    </section>
  );
}

function SubjectsSection({ t }: { t: Translate }) {
  return (
    <Section id="subjects" className="relative pb-14 sm:pb-16 scroll-mt-20">
      <div className="text-center">
        <h2 className="text-xl font-bold text-black sm:text-2xl lg:text-3xl">
          {t({ en: "Coverage across core subjects", bn: "মূল বিষয়গুলোর কভারেজ" })}
        </h2>
        <p className="mt-2 text-sm text-black/70 sm:text-[15px] lg:text-base">
          {t({
            en: "Each subject includes lessons, practice, and assessments tailored to the official syllabus.",
            bn: "প্রতিটি বিষয়ে সরকারি সিলেবাস অনুযায়ী লেসন, অনুশীলন ও মূল্যায়ন রয়েছে।",
          })}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4">
        {subjectCards.map((card) => (
          <div key={card.id} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-4">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-semibold text-black sm:text-lg">{t(card.title)}</h3>
              <span className="rounded-full bg-[#EEF2FF] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5A6CFD]">
                {t(card.tag)}
              </span>
            </div>
            <p className="mt-2.5 text-sm leading-5 text-slate-600 sm:text-[15px] sm:leading-6">
              {t(subjectDescription)}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function NctbAsk({ t }: { t: Translate }) {
  const { language } = useLanguage();
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [limitReached, setLimitReached] = useState(false);
  const [classLevel, setClassLevel] = useState("");
  const [subject, setSubject] = useState("");

  const classOptions = [
    { value: "Class 6", label: t({ en: "Class 6", bn: "Class 6" }) },
    { value: "Class 7", label: t({ en: "Class 7", bn: "Class 7" }) },
    { value: "Class 8", label: t({ en: "Class 8", bn: "Class 8" }) },
    { value: "Class 9", label: t({ en: "Class 9", bn: "Class 9" }) },
    { value: "Class 10", label: t({ en: "Class 10", bn: "Class 10" }) },
    { value: "Class 11", label: t({ en: "Class 11", bn: "Class 11" }) },
    { value: "Class 12", label: t({ en: "Class 12", bn: "Class 12" }) },
  ];
  const subjectOptions = [
    { value: "Bangla", label: t({ en: "Bangla", bn: "Bangla" }) },
    { value: "English", label: t({ en: "English", bn: "English" }) },
    { value: "Mathematics", label: t({ en: "Mathematics", bn: "Mathematics" }) },
    { value: "Science", label: t({ en: "Science", bn: "Science" }) },
    { value: "ICT", label: t({ en: "ICT", bn: "ICT" }) },
    { value: "Agriculture Studies", label: t({ en: "Agriculture Studies", bn: "Agriculture Studies" }) },
  ];

  const parseFunctionError = async (fnError: unknown) => {
    if (fnError && typeof fnError === "object" && "error" in fnError) {
      return fnError as Record<string, unknown>;
    }
    const context = (fnError as { context?: { response?: Response } }).context;
    if (!context?.response) return null;
    const response = context.response.clone();
    return response.json().catch(() => null);
  };

  const handleAsk = async () => {
    const trimmed = question.trim();
    if (!trimmed) return;
    if (!classLevel || !subject) {
      setError(t({ en: "Select class and subject first.", bn: "Select class and subject first." }));
      return;
    }
    setLoading(true);
    setError(null);
    setAnswer(null);
    setLimitReached(false);

    const { data, error: fnError } = await invokeEdgeFunction<{ reply?: string }>("nctb-qa", {
      question: trimmed,
      classLevel,
      subject,
      language,
    });

    if (fnError || !data?.reply) {
      const payload = await parseFunctionError(fnError);
      if (payload?.code === "DAILY_LIMIT") {
        setLimitReached(true);
        setError(t({ en: "Daily limit reached. Upgrade your plan to continue.", bn: "Daily limit reached. Upgrade your plan to continue." }));
      } else if (payload?.error === "Unauthorized") {
        setError(t({ en: "Please sign in to use AI.", bn: "Please sign in to use AI." }));
      } else {
        setError(
          payload?.error ||
          fnError?.message ||
          t({ en: "AI reply failed. Please try again.", bn: "AI reply failed. Please try again." })
        );
      }
    } else {
      setAnswer(data.reply as string);
    }

    setLoading(false);
  };

  return (
    <div>
      <div className="rounded-[18px] bg-white p-3.5 shadow-sm ring-1 ring-slate-100 sm:p-4">
        <div className="flex items-start gap-3">
          <textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder={t({ en: "Message Homeschool AI", bn: "Message Homeschool AI" })}
            rows={3}
            className="min-h-24 max-h-40 w-full resize-none overflow-y-auto overflow-x-hidden border-none text-sm leading-6 text-black placeholder:text-slate-400 focus:outline-none focus:ring-0 sm:max-h-48 sm:text-base"
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                if (!loading) handleAsk();
              }
            }}
          />
        </div>
        <div className="mt-3 flex flex-col gap-3 border-t border-slate-100 pt-3 sm:flex-row sm:items-end">
          <div className="grid flex-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <select
                value={classLevel}
                onChange={(event) => {
                  setClassLevel(event.target.value);
                  setError(null);
                }}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm text-black shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="">{t({ en: "Select class", bn: "Select class" })}</option>
                {classOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <select
                value={subject}
                onChange={(event) => {
                  setSubject(event.target.value);
                  setError(null);
                }}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm text-black shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="">{t({ en: "Select subject", bn: "Select subject" })}</option>
                {subjectOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button
            type="button"
            disabled={loading}
            onClick={handleAsk}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[linear-gradient(180deg,_#060BF7_0%,_#3B94DE_70%)] text-white shadow-sm transition hover:brightness-110 disabled:opacity-60 sm:h-11 sm:w-11"
            aria-label={t({ en: "Send message", bn: "Send message" })}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4l16 8-16 8 4-8-4-8z" />
            </svg>
          </button>
        </div>
      </div>
      {loading && <p className="mt-2 text-xs text-slate-500">{t({ en: "Thinking...", bn: "Thinking..." })}</p>}
      {error && (
        <div className="mt-2 space-y-1">
          <p className="text-xs text-red-600">{error}</p>
          {limitReached && (
            <Link to="/pricing" className="text-xs font-semibold text-blue-600 hover:underline">
              {t({ en: "Upgrade plan", bn: "Upgrade plan" })}
            </Link>
          )}
        </div>
      )}
      {answer && (
        <div className="mt-3 min-h-[8.5rem] max-h-[20rem] overflow-y-auto rounded-2xl bg-white/95 px-4 py-3 text-sm leading-6 text-slate-700 shadow-sm ring-1 ring-slate-100 sm:min-h-[10rem] sm:max-h-[22rem] sm:text-base">
          <p className="whitespace-pre-wrap break-words">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const t = useTranslate();

  usePageMeta({
    title: t({ en: "HomeSchool - Learn Smarter", bn: "HomeSchool - স্মার্টভাবে শিখুন" }),
    description: t({
      en: "Learn smarter with HomeSchool: lessons, quizzes, and progress insights for students and parents.",
      bn: "HomeSchool এর সাথে স্মার্টভাবে শিখুন: শিক্ষার্থী ও অভিভাবকদের জন্য লেসন, কুইজ ও অগ্রগতির তথ্য।",
    }),
  });

  return (
    <MarketingShell>
      <div className="bg-[#F8FAFF]">
        <HeroSection t={t} />
        <div className="bg-[linear-gradient(180deg,#E6F0FF_0%,#D6E5FF_45%,#8BB2F1_100%)]">
          <AssistSection t={t} />
          <SubjectsSection t={t} />
          <ParentsSection t={t} />
          <ReviewsSection t={t} />
          <PricingPreviewSection t={t} />
        </div>
      </div>
    </MarketingShell>
  );
}

function ParentsSection({ t }: { t: Translate }) {
  return (
    <Section className="py-16 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              {t({ en: "Parents stay informed without pressure", bn: "অভিভাবকরা চাপ ছাড়াই তথ্য পান" })}
            </h2>
            <p className="text-lg text-slate-600">
              {t({
                en: "Track study time, quiz scores, and weekly trends. Know when to encourage and when to assist.",
                bn: "পড়াশোনার সময়, কুইজ স্কোর এবং সাপ্তাহিক ট্রেন্ড ট্র্যাক করুন। কখন উৎসাহিত করতে হবে এবং কখন সাহায্য করতে হবে তা জানুন।"
              })}
            </p>
          </div>

          <ul className="space-y-4">
            {[
              { en: "Progress alerts for weak topics", bn: "слаб্দ বিষয়গুলোর জন্য অগ্রগতি সতর্কতা" },
              { en: "Weekly summaries for time and scores", bn: "সময় এবং স্কোরের জন্য সাপ্তাহিক সারাংশ" },
              { en: "Clear goals for the next study session", bn: "পরবর্তী স্টাডি সেশনের জন্য পরিষ্কার লক্ষ্য" }
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-700">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>{t(item)}</span>
              </li>
            ))}
          </ul>

          <Link to="/parent">
            <Button className="mt-4 h-11 rounded-full bg-[#060BF7] px-8 text-base font-semibold text-white hover:bg-[#060BF7]/90">
              {t({ en: "Visit Parent Dashboard", bn: "প্যারেন্ট ড্যাশবোর্ড দেখুন" })}
            </Button>
          </Link>
        </div>

        <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
          {/* Abstract background shapes */}
          <div className="absolute -left-4 top-10 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-purple-400/20 blur-3xl" />

          <div className="relative space-y-6">
            <div className="ml-auto w-[90%] rounded-2xl bg-[#FFF9E5] p-5 shadow-sm ring-1 ring-[#FCE7A5]/50">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCE7A5] text-amber-700">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[#854D0E]">{t({ en: "Performance Alert", bn: "পারফরম্যান্স অ্যালার্ট" })}</h4>
                  <p className="text-sm text-[#A16207]">{t({ en: "Sustained focus in Mathematics for 2hrs. Good job!", bn: "গণিতে ২ ঘণ্টা মনোযোগ ধরে রেখেছে। দারুণ কাজ!" })}</p>
                </div>
              </div>
            </div>

            <div className="w-[85%] rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="font-semibold text-slate-900">{t({ en: "Weekly Summary", bn: "সাপ্তাহিক সারাংশ" })}</h4>
                <div className="text-xs text-slate-500">12-18 Oct</div>
              </div>
              <div className="space-y-3">
                {[75, 90, 60, 85].map((val, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>{["Math", "Science", "English", "ICT"][i]}</span>
                      <span>{val}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-blue-500" style={{ width: `${val}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function PricingPreviewSection({ t }: { t: Translate }) {
  const plans = [
    {
      id: "plan-free",
      name: { en: "FREE PLAN", bn: "ফ্রি প্ল্যান" },
      price: "0",
      period: { en: "Access & Discovery", bn: "অ্যাক্সেস ও ডিসকভারি" },
      description: {
        en: "Designed to help students explore the platform and experience AI-powered learning.",
        bn: "শিক্ষার্থীদের প্ল্যাটফর্ম এক্সপ্লোর করতে এবং এআই-চালিত শিক্ষার অভিজ্ঞতা অর্জনে সাহায্য করার জন্য ডিজাইন করা হয়েছে।"
      },
      features: [
        { en: "Limited access to HomeSchool AI", bn: "HomeSchool AI-এর সীমিত অ্যাক্সেস" },
        { en: "Limited access to selected chapters", bn: "নির্বাচিত অধ্যায়গুলোতে সীমিত অ্যাক্সেস" },
        { en: "Limited usage of AI Lesson Generator", bn: "AI লেসন জেনারেটরের সীমিত ব্যবহার" },
        { en: "Limited usage of AI Quiz Generator", bn: "AI কুইজ জেনারেটরের সীমিত ব্যবহার" },
        { en: "Ideal for platform exploration", bn: "প্ল্যাটফর্ম এক্সপ্লোর করার জন্য আদর্শ" },
      ],
      cta: { en: "Start Free", bn: "ফ্রি শুরু করুন" },
    },
    {
      id: "plan-standard",
      name: { en: "STANDARD PLAN", bn: "স্ট্যান্ডার্ড প্ল্যান" },
      price: "59",
      period: { en: "Per Subject / Month", bn: "প্রতি বিষয় / মাস" },
      description: {
        en: "Built for regular learners seeking structured learning and progress tracking.",
        bn: "নিয়মিত শিক্ষার্থীদের জন্য যারা স্ট্রাকচার্ড পড়াশোনা এবং অগ্রগতি ট্র্যাক করতে চান।"
      },
      features: [
        { en: "Full access to HomeSchool AI assistant", bn: "HomeSchool AI অ্যাসিস্ট্যান্টে পূর্ণ অ্যাক্সেস" },
        { en: "Full access to selected chapters", bn: "নির্বাচিত অধ্যায়গুলোতে পূর্ণ অ্যাক্সেস" },
        { en: "Full access to AI Lesson Generator", bn: "AI লেসন জেনারেটরে পূর্ণ অ্যাক্সেস" },
        { en: "Full access to AI Quiz Generator", bn: "AI কুইজ জেনারেটরে পূর্ণ অ্যাক্সেস" },
        { en: "Complete parent dashboard", bn: "সম্পূর্ণ অভিভাবক ড্যাশবোর্ড" },
        { en: "Priority AI chat", bn: "প্রায়োরিটি AI চ্যাট" },
        { en: "Chapter-wise weakness detection", bn: "অধ্যায়ভিত্তিক দুর্বলতা সনাক্তকরণ" },
      ],
      highlight: true,
      cta: { en: "Choose Standard", bn: "স্ট্যান্ডার্ড নির্বাচন করুন" },
    },
    {
      id: "plan-premium",
      name: { en: "PREMIUM PLAN", bn: "প্রিমিয়াম প্ল্যান" },
      price: "699",
      period: { en: "Per Subject / Year", bn: "প্রতি বিষয় / বছর" },
      description: {
        en: "Designed for serious learners and parents who value long-term growth.",
        bn: "সিরিয়াস শিক্ষার্থী এবং অভিভাবকদের জন্য যারা দীর্ঘমেয়াদী উন্নতি চান।"
      },
      features: [
        { en: "Full access to HomeSchool AI", bn: "HomeSchool AI-তে পূর্ণ অ্যাক্সেস" },
        { en: "Full access to all chapters", bn: "সকল অধ্যায়ে পূর্ণ অ্যাক্সেস" },
        { en: "Full access to AI Lesson & Quiz Gen", bn: "AI লেসন ও কুইজ জেনারেটরে পূর্ণ অ্যাক্সেস" },
        { en: "Detailed parent alerts & insights", bn: "বিস্তারিত অভিভাবক অ্যালার্ট ও ইনসাইটস" },
        { en: "Priority AI chat with fastest response", bn: "দ্রুততম রেসপন্স সহ প্রায়োরিটি AI চ্যাট" },
        { en: "Chapter-wise weakness detection", bn: "অধ্যায়ভিত্তিক দুর্বলতা সনাক্তকরণ" },
        { en: "Monthly downloadable progress reports", bn: "মাসিক ডাউনলোডযোগ্য অগ্রগতি রিপোর্ট" },
      ],
      cta: { en: "Choose Premium", bn: "প্রিমিয়াম নির্বাচন করুন" },
    },
  ];

  return (
    <Section className="py-16 sm:py-24">
      <div className="mb-12 text-center">
        <div className="text-sm font-semibold uppercase tracking-wider text-primary">{t({ en: "Pricing", bn: "মূল্য" })}</div>
        <h2 className="mt-4 text-3xl font-bold font-heading sm:text-4xl">
          {t({ en: "HomeSchool Subscription Plans", bn: "HomeSchool সাবস্ক্রিপশন প্ল্যান" })}
        </h2>
        <p className="mt-4 text-lg font-medium text-slate-700">
          {t({ en: "(Applicable for Class 6 • Per Subject Pricing)", bn: "(ক্লাস ৬-এর জন্য প্রযোজ্য • প্রতি বিষয় মূল্য)" })}
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl border p-6 shadow-sm ${plan.highlight ? "border-purple-200 bg-purple-50" : "border-border bg-card"
                }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{t(plan.name)}</h3>
                {plan.highlight && (
                  <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
                    {t({ en: "Most Popular", bn: "সবচেয়ে জনপ্রিয়" })}
                  </span>
                )}
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-bold">BDT {plan.price}</span>
                <span className="text-sm text-muted-foreground">{t(plan.period)}</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{t(plan.description)}</p>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                {plan.features.map((feature) => (
                  <li key={feature.en} className="flex items-center gap-2">
                    <CheckCircle2 className={`h-4 w-4 ${plan.highlight ? "text-purple-600" : "text-primary"}`} />
                    {t(feature)}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link to="/pricing" className="w-full">
                  <Button
                    className={`w-full ${plan.highlight ? "bg-purple-600 hover:bg-purple-700 text-white" : ""}`}
                    variant={plan.highlight ? "default" : "outline"}
                  >
                    {t(plan.cta)}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function ReviewsSection({ t }: { t: Translate }) {
  const reviews = [
    {
      id: 1,
      name: { en: "Rahim Ahmed", bn: "রহিম আহমেদ" },
      role: { en: "Parent, Class 8 Student", bn: "অভিভাবক, ৮ম শ্রেণীর ছাত্র" },
      content: {
        en: "The structured quizzes and progress tracking have helped my son improve significantly in math!",
        bn: "গোছানো কুইজ এবং প্রোগ্রেস ট্র্যাকিং আমার ছেলেকে গণিতে অনেক উন্নতি করতে সাহায্য করেছে!"
      },
      avatar: "R"
    },
    {
      id: 2,
      name: { en: "Fatima Begum", bn: "ফাতিমা বেগম" },
      role: { en: "Student, Class 10", bn: "শিক্ষার্থী, ১০ম শ্রেণী" },
      content: {
        en: "I love the detailed explanations for science topics. The AI tutor is really helpful.",
        bn: "আমি বিজ্ঞানের বিষয়গুলোর বিস্তারিত ব্যাখ্যা খুব পছন্দ করি। এআই টিউটর সত্যিই সহায়ক।"
      },
      avatar: "F"
    },
    {
      id: 3,
      name: { en: "Sadiqur Rahman", bn: "সাদিকুর রহমান" },
      role: { en: "Teacher", bn: "শিক্ষক" },
      content: {
        en: "A great tool for supplementing classroom learning. It keeps students engaged efficiently.",
        bn: "শ্রেণীকক্ষে শেখার পরিপূরক হিসেবে একটি দারুণ টুল। এটি শিক্ষার্থীদের দক্ষতার সাথে ব্যস্ত রাখে।"
      },
      avatar: "S"
    }
  ];

  return (
    <Section id="reviews" className="pb-8 pt-4 sm:pb-12 scroll-mt-20">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <div key={review.id} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100 flex flex-col justify-between h-full">
            <div className="mb-4 flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} className="h-4 w-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="mb-6 text-sm leading-relaxed text-slate-700">
              "{t(review.content)}"
            </p>
            <div>
              <div className="font-semibold text-slate-900 text-sm">{t(review.name)}</div>
              <div className="text-xs text-slate-500">{t(review.role)}</div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
