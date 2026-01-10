"use client";

import { useAuth } from "@/lib/auth";
import { useTranslate } from "@/lib/i18n";
import { Bell, ChevronDown } from "lucide-react";

export function DashboardHeader() {
    const { user } = useAuth();
    const t = useTranslate();

    // Default values or from user metadata
    const displayName = user?.user_metadata?.full_name || "Arjun"; // Defaulting to Arjun as per design for demo if no name
    const displayClass = user?.user_metadata?.class || "7";

    return (
        <header className="sticky top-0 z-20 flex h-20 w-full items-center justify-between border-b border-slate-200 bg-white px-8">
            {/* Left Side: Welcome Message */}
            <div className="flex flex-col">
                <h1 className="text-xl font-bold text-slate-900 md:text-2xl">
                    {t({ en: `Welcome back, ${displayName}!`, bn: `স্বাগতম, ${displayName}!` })}
                </h1>
                <p className="text-sm text-slate-600 font-medium">
                    {t({ en: `Class : ${displayClass}`, bn: `শ্রেণী : ${displayClass}` })}
                </p>
            </div>

            {/* Right Side: Icons & Profile */}
            <div className="flex items-center gap-6">
                <button className="relative text-slate-900 hover:text-slate-600">
                    <Bell className="h-6 w-6 stroke-[2.5px]" />
                    {/* Notification Dot */}
                    <span className="absolute right-0.5 top-0.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
                </button>

                <div className="flex items-center gap-3 rounded-full bg-slate-100 px-2 py-1.5 pr-4 border border-slate-200">
                    <img
                        src="/figma/avatar-student.png"
                        onError={(e) => e.currentTarget.src = "https://github.com/shadcn.png"}
                        alt="Profile"
                        className="h-8 w-8 rounded-full object-cover"
                    />
                    <ChevronDown className="h-5 w-5 text-slate-500" />
                </div>
            </div>
        </header>
    );
}
