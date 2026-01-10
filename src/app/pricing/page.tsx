import { useState } from "react";
import { CheckCircle2, HelpCircle, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { MarketingShell } from "@/components/MarketingShell";
import { useAuth } from "@/lib/auth";
import { useStudent } from "@/lib/store";
import { supabase } from "@/lib/supabaseClient";
import { usePageMeta } from "@/lib/usePageMeta";
import { useTranslate } from "@/lib/i18n";
import { startCourseCheckout } from "@/lib/payments";

const CLASS_OPTIONS = [
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
];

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

const faqs = [
  {
    id: "faq-1",
    question: { en: "Can I upgrade later?", bn: "পরে কি আপগ্রেড করতে পারি?" },
    answer: { en: "Yes, you can upgrade at any time from the settings page.", bn: "হ্যাঁ, আপনি সেটিংস পেজ থেকে যেকোনো সময় আপগ্রেড করতে পারেন।" },
  },
  {
    id: "faq-2",
    question: { en: "Do you offer yearly discounts?", bn: "বার্ষিক ছাড় কি আছে?" },
    answer: { en: "Yearly plans are available on request for schools and institutions.", bn: "স্কুল ও প্রতিষ্ঠানের জন্য অনুরোধে বার্ষিক প্ল্যান পাওয়া যায়।" },
  },
  {
    id: "faq-3",
    question: { en: "Is there a plan for parents?", bn: "অভিভাবকদের জন্য আলাদা প্ল্যান আছে?" },
    answer: { en: "Parent access is included in Standard and Premium plans.", bn: "স্ট্যান্ডার্ড ও প্রিমিয়াম প্ল্যানে অভিভাবক অ্যাক্সেস অন্তর্ভুক্ত।" },
  },
];

export default function PricingPage() {
  const { user } = useAuth();
  const { courses, refresh } = useStudent();
  const paidCourses = courses.filter((course) => course.isFree !== true);
  const navigate = useNavigate();
  const t = useTranslate();
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [selectedCourseId, setSelectedCourseId] = useState<string>("");
  const [selectedClassLevel, setSelectedClassLevel] = useState("");
  const [isUpdatingClass, setIsUpdatingClass] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const selectedPlan = plans.find((plan) => plan.id === selectedPlanId) ?? null;

  const openCheckout = (planId: string) => {
    if (!user) {
      navigate("/login");
      return;
    }
    setSelectedPlanId(planId);
    setPaymentError(null);
    const firstCourseId = paidCourses[0]?.id ?? "";
    setSelectedCourseId(firstCourseId);
    if (!firstCourseId) {
      setSelectedClassLevel(user?.user_metadata?.class ?? "");
    }
  };

  const closeCheckout = () => {
    if (isPaying) return;
    setSelectedPlanId(null);
    setPaymentError(null);
  };

  const handleClassUpdate = async () => {
    if (!user || !selectedClassLevel) {
      setPaymentError(t({ en: "Please select a class.", bn: "একটি ক্লাস নির্বাচন করুন।" }));
      return;
    }
    setIsUpdatingClass(true);
    setPaymentError(null);
    const { error } = await supabase
      .from("user_profiles")
      .upsert({ user_id: user.id, class_level: selectedClassLevel }, { onConflict: "user_id" });
    if (error) {
      setPaymentError(error.message);
      setIsUpdatingClass(false);
      return;
    }
    await refresh();
    setIsUpdatingClass(false);
    setSelectedCourseId("");
    setSelectedClassLevel(user?.user_metadata?.class ?? "");
  };

  const handleCheckout = async () => {
    if (!selectedPlan || !selectedCourseId) {
      setPaymentError(t({ en: "Please select a course.", bn: "একটি কোর্স নির্বাচন করুন।" }));
      return;
    }

    setIsPaying(true);
    setPaymentError(null);
    try {
      await startCourseCheckout(selectedCourseId, {
        planId: selectedPlan.id === "plan-standard" ? "standard" : "premium",
      });
    } catch (error) {
      setPaymentError(error instanceof Error ? error.message : "Payment failed. Please try again.");
      setIsPaying(false);
    }
  };

  usePageMeta({
    title: t({ en: "Pricing", bn: "মূল্য" }),
    description: t({ en: "Compare HomeSchool plans for Class 6-12 learning and parent visibility.", bn: "ক্লাস ৬-১২ শেখা ও অভিভাবক ভিজিবিলিটির জন্য HomeSchool প্ল্যান তুলনা করুন।" }),
  });

  return (
    <MarketingShell>
      <section className="bg-gradient-to-b from-background via-primary/5 to-background py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <div className="text-sm font-semibold uppercase tracking-wider text-primary">{t({ en: "Pricing", bn: "মূল্য" })}</div>
          <h1 className="mt-4 text-4xl font-bold font-heading sm:text-5xl">
            {t({ en: "HomeSchool Subscription Plans", bn: "HomeSchool সাবস্ক্রিপশন প্ল্যান" })}
          </h1>
          <p className="mt-4 text-lg font-medium text-slate-700">
            {t({ en: "(Applicable for Class 6 • Per Subject Pricing)", bn: "(ক্লাস ৬-এর জন্য প্রযোজ্য • প্রতি বিষয় মূল্য)" })}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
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
                      {t({ en: "Most popular", bn: "সবচেয়ে জনপ্রিয়" })}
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
                {plan.id === "plan-free" ? (
                  <Link to={user ? "/courses" : "/signup"} className="mt-6 inline-block w-full">
                    <Button
                      className={`w-full ${plan.highlight ? "bg-purple-600 hover:bg-purple-700 text-white" : ""}`}
                      variant={plan.highlight ? "default" : "outline"}
                    >
                      {t(plan.cta)}
                    </Button>
                  </Link>
                ) : (
                  <div className="mt-6">
                    <Button
                      className={`w-full ${plan.highlight ? "bg-purple-600 hover:bg-purple-700 text-white" : ""}`}
                      variant={plan.highlight ? "default" : "outline"}
                      onClick={() => openCheckout(plan.id)}
                    >
                      {t({ en: "Pay now", bn: "এখনই পেমেন্ট করুন" })}
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-slate-200 pt-8">
            <h3 className="mb-6 text-center text-lg font-semibold text-slate-800">{t({ en: "Plan Coverage", bn: "প্ল্যান কভারেজ" })}</h3>
            <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="font-medium text-slate-700">{t({ en: "Applicable for Class 6", bn: "ক্লাস ৬-এর জন্য প্রযোজ্য" })}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="font-medium text-slate-700">{t({ en: "Available for every subject", bn: "প্রতিটি বিষয়ের জন্য উপলব্ধ" })}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="font-medium text-slate-700">{t({ en: "Scalable to higher classes", bn: "উপরের ক্লাসের জন্য স্কেলেবল" })}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center">
            <div className="text-sm font-semibold uppercase tracking-wider text-primary">{t({ en: "Pricing FAQ", bn: "মূল্য FAQ" })}</div>
            <h2 className="mt-3 text-3xl font-bold font-heading sm:text-4xl">{t({ en: "Questions, answered", bn: "প্রশ্নের উত্তর" })}</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {faqs.map((faq) => (
              <div key={faq.id} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <HelpCircle className="h-5 w-5 text-primary" />
                <h3 className="mt-4 text-lg font-semibold">{t(faq.question)}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t(faq.answer)}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/contact">
              <Button variant="outline">{t({ en: "Talk to sales", bn: "সেলস টিমের সাথে কথা বলুন" })}</Button>
            </Link>
          </div>
        </div>
      </section>

      {selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4 py-6">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {t({ en: "Choose a course", bn: "কোর্স নির্বাচন করুন" })}
                </h3>
                <p className="text-sm text-slate-500">
                  {t({
                    en: "Select which course to unlock with this plan.",
                    bn: "এই প্ল্যান দিয়ে কোন কোর্স আনলক করবেন তা নির্বাচন করুন।",
                  })}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCheckout}
                className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
                aria-label={t({ en: "Close", bn: "বন্ধ করুন" })}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {paidCourses.length === 0 ? (
                courses.length === 0 ? (
                  <>
                    <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                      {t({
                        en: "No courses are available for your class yet. Select your class and refresh.",
                        bn: "আপনার ক্লাসের জন্য এখনো কোর্স নেই। ক্লাস নির্বাচন করে রিফ্রেশ করুন।",
                      })}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">
                        {t({ en: "Class", bn: "ক্লাস" })}
                      </label>
                      <select
                        value={selectedClassLevel}
                        onChange={(event) => setSelectedClassLevel(event.target.value)}
                        className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                      >
                        <option value="" disabled>
                          {t({ en: "Select class", bn: "ক্লাস নির্বাচন করুন" })}
                        </option>
                        {CLASS_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                    <Button
                      variant="outline"
                      onClick={handleClassUpdate}
                      disabled={!selectedClassLevel || isUpdatingClass}
                      className="w-full"
                    >
                      {isUpdatingClass
                        ? t({ en: "Refreshing...", bn: "রিফ্রেশ হচ্ছে..." })
                        : t({ en: "Refresh courses", bn: "কোর্স রিফ্রেশ করুন" })}
                    </Button>
                  </>
                ) : (
                  <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                    {t({
                      en: "All available courses are free right now. No payment required.",
                      bn: "এখন সব উপলব্ধ কোর্স ফ্রি। পেমেন্ট প্রয়োজন নেই।",
                    })}
                  </div>
                )
              ) : (
                <>
                  <label className="text-sm font-medium text-slate-700">{t({ en: "Course", bn: "কোর্স" })}</label>
                  <select
                    value={selectedCourseId}
                    onChange={(event) => setSelectedCourseId(event.target.value)}
                    className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="" disabled>
                      {t({ en: "Select a course", bn: "কোর্স নির্বাচন করুন" })}
                    </option>
                    {paidCourses.map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.title}
                      </option>
                    ))}
                  </select>
                </>
              )}
            </div>

            {paymentError && <p className="mt-3 text-sm text-red-500">{paymentError}</p>}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-slate-500">
                {t({ en: "Plan price", bn: "প্ল্যান মূল্য" })}:{" "}
                <span className="font-semibold text-slate-800">BDT {selectedPlan.price}</span>
              </div>
              <Button onClick={handleCheckout} disabled={isPaying || !selectedCourseId || paidCourses.length === 0}>
                {isPaying ? t({ en: "Redirecting...", bn: "রিডাইরেক্ট হচ্ছে..." }) : t({ en: "Pay now", bn: "পেমেন্ট করুন" })}
              </Button>
            </div>
          </div>
        </div>
      )}
    </MarketingShell>
  );
}
