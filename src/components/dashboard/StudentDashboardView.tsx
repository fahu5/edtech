"use client";

import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ChevronRight } from "lucide-react";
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
    title: { en: "Soptoborna", bn: "সপ্তবর্ণা" },
    image: "/figma/subject-01.png",
  },
  {
    id: 2,
    title: { en: "Anondopath", bn: "আনন্দপাঠ" },
    image: "/figma/subject-02.png",
  },
  {
    id: 3,
    title: { en: "Bangla Bekoron", bn: "বাংলা ব্যাকরণ ও নির্মিতি" },
    image: "/figma/subject-03.png",
  },
  {
    id: 4,
    title: { en: "English For Today", bn: "ENGLISH FOR TODAY" },
    image: "/figma/subject-04.png",
  },
  {
    id: 5,
    title: { en: "English Grammar", bn: "ENGLISH GRAMMAR AND COMPOSITION" },
    image: "/figma/subject-05.png",
  },
  {
    id: 6,
    title: { en: "Mathematics", bn: "গণিত" },
    image: "/figma/subject-06.png",
  },
  {
    id: 7,
    title: { en: "Information and Communication Technology", bn: "তথ্য ও যোগাযোগ প্রযুক্তি" },
    image: "/figma/subject-07.png",
  },
  {
    id: 8,
    title: { en: "Bangladesh and Global Studies", bn: "বাংলাদেশ ও বিশ্বপরিচয়" },
    image: "/figma/subject-08.png",
  },
  {
    id: 9,
    title: { en: "Science", bn: "বিজ্ঞান" },
    image: "/figma/subject-01.png",
  },
  {
    id: 10,
    title: { en: "Physical Education", bn: "শারীরিক শিক্ষা ও স্বাস্থ্য" },
    image: "/figma/subject-02.png",
  },
  {
    id: 11,
    title: { en: "Life and Livelihood", bn: "কর্ম ও জীবনমুখী শিক্ষা" },
    image: "/figma/subject-03.png",
  },
  {
    id: 12,
    title: { en: "Agriculture", bn: "কৃষিশিক্ষা" },
    image: "/figma/subject-04.png",
  },
  {
    id: 13,
    title: { en: "Home Science", bn: "গার্হস্থ্যবিজ্ঞান" },
    image: "/figma/subject-05.png",
  },
  {
    id: 14,
    title: { en: "Arts and Crafts", bn: "চারু ও কারুকলা" },
    image: "/figma/subject-06.png",
  },
  {
    id: 15,
    title: { en: "Islam Education", bn: "ইসলাম শিক্ষা" },
    image: "/figma/subject-07.png",
  },
  {
    id: 16,
    title: { en: "Hindu Religion", bn: "হিন্দুধর্ম শিক্ষা" },
    image: "/figma/subject-08.png",
  },
];

export function StudentDashboardView() {
  const t = useTranslate();
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="flex flex-col space-y-8">

      {/* Search Bar */}
      <div className="relative w-full">
        <input
          type="text"
          placeholder="search class name"
          className="w-full h-14 rounded-full border border-slate-300 pl-6 pr-12 text-base text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 shadow-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Search className="absolute right-5 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-400" />
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-10 border-b border-slate-200">
        {TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={cn(
              "pb-3 text-base font-bold transition-all relative",
              activeTab === tab.value
                ? "text-[#2563EB] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-[#2563EB]"
                : "text-slate-900 hover:text-[#2563EB]"
            )}
          >
            {t(tab.label)}
          </button>
        ))}
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
        {COURSES.filter(c => t(c.title).toLowerCase().includes(searchQuery.toLowerCase())).map((course) => (
          <Link
            key={course.id}
            to={`/courses/${course.id}`} // Link to the specific course page
            className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 block"
          >
            {/* Image Container */}
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={course.image}
                alt={t(course.title)}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
            </div>

            {/* Content Container */}
            <div className="flex flex-1 flex-col p-5">
              {/* Subject Name */}
              <h3 className="mb-4 text-lg font-bold text-slate-800 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors">
                {t(course.title)}
              </h3>

              {/* Continue Class Button */}
              <div className="mt-auto">
                <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white transition-all hover:bg-blue-700 active:scale-95 shadow-sm group-hover:shadow-blue-200">
                  <span>{t({ en: "Continue Class", bn: "ক্লাস চালিয়ে যান" })}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
}
