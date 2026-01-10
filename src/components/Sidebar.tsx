
"use client";

import { Link, NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, BookOpen, CalendarDays, Brain, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth";
import { useTranslate } from "@/lib/i18n";

const sidebarItems = [
  {
    title: { en: "Class", bn: "ক্লাস" },
    href: "/class",
    icon: BookOpen,
  },
  {
    title: { en: "Schedule", bn: "রুটিন" },
    href: "/schedule",
    icon: CalendarDays,
  },
  {
    title: { en: "AI Tutor", bn: "এআই টিউটর" },
    href: "/ai-tutor",
    icon: Brain,
  },
  {
    title: { en: "Progress", bn: "অগ্রগতি" },
    href: "/progress",
    icon: Clock,
  },
];

export function Sidebar() {
  const navigate = useNavigate();
  const { signOut, user } = useAuth();
  const t = useTranslate();
  const displayName =
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    t({ en: "Student", bn: "শিক্ষার্থী" });

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  return (
    <div className="fixed left-0 top-0 hidden h-screen w-64 flex-col border-r border-slate-200 bg-white md:flex">
      <div className="p-6 flex justify-center">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="HomeSchool" className="h-12 w-auto" loading="lazy" />
        </Link>
      </div>

      <nav className="flex flex-1 flex-col gap-2 px-4 py-6" aria-label="Dashboard">
        {sidebarItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.href}
              to={item.href}
              end
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center gap-2 rounded-xl px-2 py-4 text-xs font-semibold transition-all duration-200",
                  isActive
                    ? "bg-[#D0E6F7] text-slate-900 shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                )
              }
            >
              <Icon className="h-8 w-8 stroke-1.5" />
              <span>{t(item.title)}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* <div className="border-t border-slate-200 p-4">
         Keeping this hidden for now as per design focus on top items, 
         but keeping the code structure if needed to re-enable 
      </div> */}
    </div>
  );
}

