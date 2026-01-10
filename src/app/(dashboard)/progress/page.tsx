"use client";

import { useTranslate } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  Clock,
  Target,
  BookOpen,
  TrendingUp,
  Calculator,
  FlaskConical,
  Languages,
  Globe,
  Flame,
  MoreHorizontal
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

// Mock Data
const SUBJECT_PERFORMANCE = [
  { name: 'Math', score: 85, fill: '#8B5CF6' },
  { name: 'English', score: 92, fill: '#8B5CF6' }, // Using same purple for simplicity as per design
  { name: 'Social', score: 78, fill: '#8B5CF6' },
  { name: 'Hindi', score: 88, fill: '#8B5CF6' }, // Or any 4th subject
];

const WEEKLY_STUDY_DATA = [
  { name: 'Week 1', hours: 12 },
  { name: 'Week 2', hours: 15 },
  { name: 'Week 3', hours: 18 },
  { name: 'Week 4', hours: 14 },
];

const LEADERBOARD = [
  { rank: 1, name: "Arian Ahmed", points: 2450, color: "bg-yellow-100 text-yellow-700" },
  { rank: 2, name: "Sumaiya Islam", points: 2320, color: "bg-slate-100 text-slate-700" },
  { rank: 3, name: "Rahim Uddin", points: 2100, color: "bg-orange-100 text-orange-700" },
  { rank: 4, name: "You", points: 1850, color: "bg-blue-100 text-blue-700", isMe: true },
  { rank: 5, name: "Nusrat Jahan", points: 1780, color: "bg-slate-100 text-slate-700" },
];

const NEXT_DAY_CLASSES = [
  { subject: "Mathematics", topic: "Algebra - Quadratic Equations", time: "10:00 AM", icon: Calculator, color: "bg-blue-100 text-blue-600" },
  { subject: "Science", topic: "Physics - Forces and Motion", time: "11:30 AM", icon: FlaskConical, color: "bg-green-100 text-green-600" },
  { subject: "English", topic: "Literature - Poetry Analysis", time: "02:00 PM", icon: Languages, color: "bg-purple-100 text-purple-600" },
];

export default function ProgressPage() {
  const t = useTranslate();

  return (
    <div className="flex flex-col space-y-8">
      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Study Streak"
          value="12"
          subValue="Days"
          label="Keep it up!"
          labelColor="text-orange-500"
          icon={<Target className="h-6 w-6 text-orange-500" />}
          bgIcon="bg-orange-100"
        />
        <StatsCard
          title="Total Hours"
          value="59 hrs"
          label="+8% this week"
          labelColor="text-green-500"
          icon={<Clock className="h-6 w-6 text-blue-500" />}
          bgIcon="bg-blue-100"
        />
        <StatsCard
          title="Average Score"
          value="85%"
          label="+3% improvement"
          labelColor="text-green-500"
          icon={<TrendingUp className="h-6 w-6 text-green-500" />}
          bgIcon="bg-green-100"
        />
        <StatsCard
          title="Lessons Done"
          value="62/84"
          label="74% complete"
          labelColor="text-purple-500"
          icon={<BookOpen className="h-6 w-6 text-purple-500" />}
          bgIcon="bg-purple-100"
        />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Main Content Column (2/3 width) */}
        <div className="lg:col-span-2 space-y-8">

          {/* My Subjects */}
          <div className="bg-white rounded-none space-y-4">
            <h2 className="text-lg font-bold text-slate-900">My Subjects</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <SubjectCard title="Mathematics" completed={18} total={24} percentage={75} color="bg-blue-500" icon={Calculator} iconBg="bg-blue-500" />
              <SubjectCard title="Science" completed={16} total={20} percentage={82} color="bg-green-500" icon={FlaskConical} iconBg="bg-green-500" />
              <SubjectCard title="English" completed={12} total={18} percentage={68} color="bg-purple-500" icon={Languages} iconBg="bg-purple-500" />
              <SubjectCard title="Social Studies" completed={16} total={22} percentage={71} color="bg-orange-500" icon={Globe} iconBg="bg-orange-500" />
            </div>
          </div>

          {/* Subject Performance Chart */}
          <div className="bg-white rounded-2xl p-6 shadow-sm ring-1 ring-slate-100">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Subject Performance</h2>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SUBJECT_PERFORMANCE} barSize={60}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 14 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 14 }} />
                  <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="score" radius={[8, 8, 8, 8]} fill="#8B5CF6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Weekly Study Hours Chart */}
          <div className="bg-white rounded-2xl p-6 shadow-sm ring-1 ring-slate-100">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Weekly Study Hours</h2>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={WEEKLY_STUDY_DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Line type="monotone" dataKey="hours" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Right Sidebar Column (1/3 width) */}
        <div className="space-y-6">

          {/* Streak Widget */}
          <div className="bg-white rounded-2xl p-6 shadow-sm ring-1 ring-slate-100 text-center">
            <div className="flex justify-center mb-2">
              <Flame className="h-8 w-8 text-orange-500 fill-orange-500 animate-pulse" />
            </div>
            <div className="text-3xl font-bold text-slate-900">5 Days</div>
            <div className="text-sm text-slate-500 font-medium">Current Streak</div>
            <div className="flex justify-center gap-1 mt-4">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                <div key={i} className={cn("h-8 w-2 rounded-full", i < 5 ? "bg-orange-500" : "bg-slate-200")}></div>
              ))}
            </div>
          </div>

          {/* Leaderboard Widget */}
          <div className="bg-white rounded-2xl p-6 shadow-sm ring-1 ring-slate-100">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-yellow-500 text-xl">👑</span>
              <h3 className="font-bold text-slate-900">Leaderboard</h3>
            </div>
            <div className="space-y-4">
              {LEADERBOARD.map((user) => (
                <div key={user.rank} className={cn("flex items-center justify-between p-3 rounded-xl", user.isMe ? "bg-blue-50 ring-1 ring-blue-100" : "")}>
                  <div className="flex items-center gap-3">
                    <span className={cn("flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold", user.isMe ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500")}>
                      #{user.rank}
                    </span>
                    <span className={cn("text-sm font-semibold", user.isMe ? "text-blue-700" : "text-slate-700")}>
                      {user.name}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{user.points} pts</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 text-xs text-slate-500 font-medium hover:text-slate-900">View All Rankings</button>
          </div>

          {/* Next Day Classes Widget */}
          <div className="bg-white rounded-2xl p-6 shadow-sm ring-1 ring-slate-100">
            <h3 className="font-bold text-slate-900 mb-6">Next Day Classes</h3>
            <div className="space-y-4">
              {NEXT_DAY_CLASSES.map((item, idx) => (
                <div key={idx} className="flex gap-4 p-3 rounded-xl bg-slate-50">
                  <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", item.color)}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">{item.subject}</div>
                    <div className="text-xs text-slate-500 line-clamp-1">{item.topic}</div>
                    <div className="mt-2 flex items-center gap-3 text-[10px] font-medium text-slate-400">
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {item.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

function StatsCard({ title, value, subValue, label, labelColor, icon, bgIcon }: any) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm ring-1 ring-slate-100">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-3xl font-bold text-slate-900">{value}</span>
            {subValue && <span className="text-sm font-medium text-slate-500">{subValue}</span>}
          </div>
        </div>
        <div className={cn("p-2 rounded-xl", bgIcon)}>
          {icon}
        </div>
      </div>
      <p className={cn("mt-4 text-xs font-semibold", labelColor || "text-slate-500")}>
        {label}
      </p>
    </div>
  );
}

function SubjectCard({ title, completed, total, percentage, color, icon: Icon, iconBg }: any) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm ring-1 ring-slate-100 border border-slate-100">
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-4 text-white", iconBg)}>
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="font-bold text-slate-900">{title}</h3>
      <div className="mt-3 flex justify-between text-xs text-slate-500 font-medium">
        <span>{completed}/{total} lessons</span>
        <span>{percentage}%</span>
      </div>
      <div className="mt-2 h-2 w-full rounded-full bg-slate-100">
        <div
          className={cn("h-full rounded-full", color)}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function CalendarDays({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /><path d="M8 14h.01" /><path d="M12 14h.01" /><path d="M16 14h.01" /><path d="M8 18h.01" /><path d="M12 18h.01" /><path d="M16 18h.01" /></svg>
  )
}
