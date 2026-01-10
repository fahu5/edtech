"use client";

import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/lib/auth";
import { Search, ChevronRight, ChevronDown } from "lucide-react";
import { useStudent } from "@/lib/store";
import { useTranslate } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const TABS = [
    { label: { en: "All Class", bn: "সব ক্লাস" }, value: "all" },
    { label: { en: "Ongoing Class", bn: "চলমান ক্লাস" }, value: "ongoing" },
    { label: { en: "Ended Class", bn: "শেষ ক্লাস" }, value: "ended" },
];

const COURSES = [
    {
        id: 1,
        title: { en: "Bangla", bn: "বাংলা" },
        gradient: "from-emerald-600 via-emerald-500 to-emerald-700",
    },
    {
        id: 2,
        title: { en: "Social Science", bn: "সমাজবিজ্ঞান" },
        gradient: "from-teal-600 via-cyan-500 to-emerald-600",
    },
    {
        id: 3,
        title: { en: "English 1st Paper", bn: "ইংরেজি ১ম পত্র" },
        gradient: "from-amber-600 via-orange-500 to-amber-700",
    },
    {
        id: 4,
        title: { en: "English 2nd Paper", bn: "ইংরেজি ২য় পত্র" },
        gradient: "from-emerald-600 via-lime-500 to-emerald-700",
    },
    {
        id: 5,
        title: { en: "Mathematics", bn: "গণিত" },
        gradient: "from-indigo-600 via-blue-500 to-indigo-700",
    },
    {
        id: 6,
        title: { en: "ICT", bn: "তথ্য ও যোগাযোগ প্রযুক্তি" },
        gradient: "from-slate-600 via-slate-500 to-slate-700",
    },
    {
        id: 7,
        title: { en: "Science", bn: "বিজ্ঞান" },
        gradient: "from-emerald-700 via-emerald-600 to-emerald-800",
    },
    {
        id: 8,
        title: { en: "Religion & Ethics", bn: "ধর্ম ও নৈতিক শিক্ষা" },
        gradient: "from-rose-600 via-rose-500 to-rose-700",
    },
    {
        id: 9,
        title: { en: "Agriculture Studies", bn: "কৃষি শিক্ষা" },
        gradient: "from-green-700 via-green-600 to-emerald-700",
    },
    {
        id: 10,
        title: { en: "Fine Arts", bn: "চারু ও কারুকলা" },
        gradient: "from-purple-600 via-purple-500 to-indigo-600",
    },
    {
        id: 11,
        title: { en: "Civics & Citizenship", bn: "পৌরনীতি ও নাগরিকতা" },
        gradient: "from-yellow-700 via-yellow-600 to-orange-600",
    },
    {
        id: 12,
        title: { en: "Geography", bn: "ভূগোল" },
        gradient: "from-sky-600 via-sky-500 to-blue-600",
    },
    {
        id: 13,
        title: { en: "Health & Sports", bn: "শারীরিক শিক্ষা" },
        gradient: "from-red-600 via-red-500 to-orange-600",
    },
    {
        id: 14,
        title: { en: "Music", bn: "সঙ্গীত" },
        gradient: "from-amber-700 via-amber-600 to-yellow-600",
    },
    {
        id: 15,
        title: { en: "Drawing", bn: "অঙ্কন" },
        gradient: "from-lime-600 via-lime-500 to-green-600",
    },
    {
        id: 16,
        title: { en: "Science Lab", bn: "বিজ্ঞানাগার" },
        gradient: "from-blue-700 via-blue-600 to-indigo-700",
    },
    {
        id: 17,
        title: { en: "History", bn: "ইতিহাস" },
        gradient: "from-emerald-700 via-emerald-600 to-teal-700",
    },
    {
        id: 18,
        title: { en: "Economics", bn: "অর্থনীতি" },
        gradient: "from-orange-700 via-orange-600 to-amber-700",
    },
];

export default function ClassPage() {
    const { user } = useAuth();
    const { courses } = useStudent(); // Get dynamic courses
    const t = useTranslate();
    const [activeTab, setActiveTab] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");

    const displayName = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Arjun";
    const displayClass = user?.user_metadata?.class || "7";

    return (
        <div className="flex flex-col space-y-6">


            <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/60">
                <div className="flex flex-col gap-4">
                    {/* Search Bar */}
                    <div className="relative w-full">
                        <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="search"
                            placeholder="Search class name"
                            className="w-full h-11 rounded-full border border-slate-200 bg-white px-4 pr-10 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* Tabs */}
                    <div className="flex flex-wrap items-center gap-6 border-b border-slate-200 pb-2 text-sm font-medium text-slate-500">
                        {TABS.map((tab) => (
                            <button
                                key={tab.value}
                                onClick={() => setActiveTab(tab.value)}
                                className={cn(
                                    "relative pb-2 transition-colors",
                                    activeTab === tab.value
                                        ? "text-blue-600"
                                        : "hover:text-slate-700"
                                )}
                            >
                                {t(tab.label)}
                                {activeTab === tab.value && (
                                    <span className="absolute left-0 right-0 -bottom-[9px] h-0.5 rounded-full bg-blue-600" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Course Grid */}
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                        {COURSES.filter(c => t(c.title).toLowerCase().includes(searchQuery.toLowerCase())).map((course) => {
                            // Find matching course in store to get real ID
                            const storeCourse = courses.find(c =>
                                c.title.trim().toLowerCase() === course.title.en.trim().toLowerCase() ||
                                c.title.trim().toLowerCase() === course.title.bn.trim().toLowerCase()
                            );
                            const targetId = storeCourse ? storeCourse.id : `mock-course-${course.id}`;

                            return (
                                <div key={course.id} className="rounded-2xl border border-slate-200/70 bg-white p-3 shadow-sm">
                                    <Link
                                        to={`/chapter/${targetId}`}
                                        className={cn(
                                            "relative block w-full overflow-hidden rounded-xl bg-gradient-to-b text-white transition-transform hover:scale-[1.02]",
                                            course.gradient
                                        )}
                                    >
                                        <div className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-700">
                                            {displayClass}
                                        </div>

                                        <div className="flex min-h-[160px] flex-col items-center justify-center px-3 text-center">
                                            <div className="text-sm font-semibold">{t(course.title)}</div>
                                        </div>

                                        <div className="absolute bottom-3 left-3 right-3">
                                            <div className="w-full text-center rounded-full bg-white/90 py-1.5 text-[11px] font-semibold text-slate-700 shadow-sm cursor-pointer">
                                                Continue Class
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
