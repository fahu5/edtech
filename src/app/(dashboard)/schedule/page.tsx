"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Flame } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslate } from "@/lib/i18n";
import {
    format,
    addMonths,
    subMonths,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    eachDayOfInterval,
    isSameMonth,
    isSameDay,
    isToday
} from "date-fns";

const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

export default function SchedulePage() {
    const t = useTranslate();
    const [currentDate, setCurrentDate] = useState(new Date());

    const goToNextMonth = () => setCurrentDate(addMonths(currentDate, 1));
    const goToPrevMonth = () => setCurrentDate(subMonths(currentDate, 1));

    // Generate Calendar Grid
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

    // Mock Events Logic (Randomly assign for demo purposes based on day index)
    const getEventForDate = (date: Date) => {
        const day = date.getDate();
        // Static mock data logic preserved for visual consistency with screenshot
        if (day === 1 && date.getMonth() === 0) return { type: 'holiday', label: "New Year's Day" };
        if (day % 10 === 0) return { type: 'fire' };
        if (day === 14) return { hasNotification: true };
        return null;
    };

    return (
        <div className="flex flex-col h-full bg-white">
            {/* Calendar Header with Today's Date */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                        {format(currentDate, "MMMM yyyy")}
                        <span className="text-slate-400 font-normal text-lg">| Today</span>
                    </h1>
                    <p className="text-slate-500 mt-1">{format(new Date(), "EEEE, MM/dd/yyyy")}</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={goToPrevMonth} className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50">
                        <ChevronLeft className="h-4 w-4 text-slate-600" />
                    </button>
                    <button onClick={goToNextMonth} className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50">
                        <ChevronRight className="h-4 w-4 text-slate-600" />
                    </button>
                </div>
            </div>

            {/* Calendar Grid */}
            <div className="w-full border border-slate-200 rounded-xl overflow-hidden shadow-sm">

                {/* Days Header */}
                <div className="grid grid-cols-7 border-b border-slate-200 bg-white">
                    {DAYS.map((day) => (
                        <div key={day} className="py-4 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">
                            {day}
                        </div>
                    ))}
                </div>

                {/* Days Cells */}
                <div className="grid grid-cols-7 bg-slate-200 gap-px">
                    {calendarDays.map((day, idx) => {
                        const event = getEventForDate(day);
                        const isCurrentMonth = isSameMonth(day, monthStart);
                        const isDayToday = isToday(day);

                        return (
                            <div key={day.toISOString()} className={cn(
                                "min-h-[100px] bg-white p-2 flex flex-col items-center relative transition-colors",
                                isCurrentMonth ? "hover:bg-slate-50" : "bg-slate-50/50 text-slate-400",
                                isDayToday && "bg-blue-50/30"
                            )}>
                                <span className={cn(
                                    "text-xs font-semibold mb-2 h-7 w-7 flex items-center justify-center rounded-full",
                                    !isCurrentMonth && "text-slate-400",
                                    isDayToday ? "bg-blue-600 text-white" : "text-slate-700"
                                )}>
                                    {format(day, "d")}
                                </span>

                                {/* Events */}
                                {event?.type === 'holiday' && (
                                    <div className="mt-2 w-full bg-emerald-600 text-white text-[10px] font-bold px-2 py-1 rounded-sm text-center leading-tight shadow-sm">
                                        {event.label}
                                    </div>
                                )}

                                {event?.type === 'fire' && (
                                    <div className="mt-2">
                                        <Flame className="h-6 w-6 text-orange-500 fill-orange-500 animate-pulse" />
                                    </div>
                                )}

                                {/* Notification Dot */}
                                {event?.hasNotification && (
                                    <div className="absolute top-2 right-2 h-5 w-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold shadow-md">
                                        3
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
