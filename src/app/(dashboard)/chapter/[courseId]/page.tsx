import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useStudent } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
    ChevronLeft,
    Clock,
    BookOpen,
    Brain,
    FileText,
    CheckCircle2,
    Circle,
    Atom,
    Calculator,
    Globe,
    Languages,
    Music,
    Palette,
    Menu,
    ChevronDown,
    Send
} from "lucide-react";

// Types for tabs
type TabType = "brainbite" | "lesson-gen" | "quiz-gen";

export default function CourseDetailPage() {
    const { courseId } = useParams<{ courseId: string }>();
    const navigate = useNavigate();
    const { courses, loading } = useStudent();

    // State
    const [activeTab, setActiveTab] = useState<TabType>("brainbite");
    const [isSidebarOpen, setIsSidebarOpen] = useState(true); // For mobile responsiveness
    const [brainBiteStarted, setBrainBiteStarted] = useState(false); // To toggle between intro and chat

    // Find current course
    const course = courses.find(c => c.id === courseId);

    // Find active chapter (default to first if not specific)
    const [activeChapterId, setActiveChapterId] = useState<string | null>(null);

    useEffect(() => {
        if (course && course.chapters && course.chapters.length > 0 && !activeChapterId) {
            setActiveChapterId(course.chapters[0].id);
        }
    }, [course, activeChapterId]);

    if (loading) {
        return (
            <div className="flex h-[calc(100vh-2rem)] items-center justify-center bg-slate-50 p-4">
                <div className="flex flex-col items-center gap-4">
                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
                    <p className="text-sm font-medium text-slate-500">Loading course content...</p>
                </div>
            </div>
        );
    }

    if (!course) {
        return <div className="p-8 text-center">Course not found</div>;
    }

    const activeChapter = course.chapters?.find(ch => ch.id === activeChapterId) || course.chapters?.[0];

    return (
        <div className="flex h-[calc(100vh-2rem)] gap-4 overflow-hidden bg-slate-50 p-4">
            {/* LEFT SIDEBAR (Course Navigation) */}
            <div className={cn(
                "flex w-80 flex-col gap-6 overflow-y-auto rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/50 transition-all duration-300",
                !isSidebarOpen && "hidden" // Handle responsive visibility
            )}>
                {/* Back Link */}
                <Link to="/class" className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-800">
                    <ChevronLeft className="h-4 w-4" />
                    Class
                </Link>

                {/* Selected Subject Card */}
                <div>
                    <div className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Select Subject
                    </div>
                    <div className={cn(
                        "flex items-center gap-3 rounded-2xl p-4 text-white shadow-md transition-transform hover:scale-[1.02]",
                        course.color || "bg-emerald-600" // Fallback color
                    )}>
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                            {/* Icon based on subject name could go here, generic for now */}
                            <BookOpen className="h-5 w-5 text-white" />
                        </div>
                        <div className="font-bold">{course.title}</div>
                    </div>
                </div>

                {/* Chapters List */}
                <div className="flex-1">
                    <div className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Chapters
                    </div>
                    <div className="flex flex-col gap-3">
                        {course.chapters?.map((chapter) => (
                            <button
                                key={chapter.id}
                                onClick={() => setActiveChapterId(chapter.id)}
                                className={cn(
                                    "group relative flex w-full flex-col gap-1 rounded-2xl border p-4 text-left transition-all hover:bg-slate-50",
                                    activeChapterId === chapter.id
                                        ? "border-blue-600 bg-blue-50/30 ring-1 ring-blue-600/20"
                                        : "border-slate-200"
                                )}
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <span className={cn(
                                        "text-sm font-semibold",
                                        activeChapterId === chapter.id ? "text-blue-700" : "text-slate-700"
                                    )}>
                                        {chapter.title}
                                    </span>
                                    {/* Completion Status Icon Placeholder */}
                                    <CheckCircle2 className="h-4 w-4 text-slate-300" />
                                </div>
                                <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400">
                                    <Clock className="h-3 w-3" />
                                    <span>{chapter.durationMinutes || 45} min</span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* RIGHT CONTENT AREA */}
            <div className="flex flex-1 flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200/50">
                {/* Header */}
                <div className="relative shrink-0 overflow-hidden bg-gradient-to-r from-blue-600 to-cyan-500 p-8 text-white">
                    {/* Background Pattern (Optional) */}
                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>

                    <div className="relative z-10 flex flex-col gap-4">
                        {/* Breadcrumbs */}
                        <div className="flex items-center gap-2 text-xs font-medium text-blue-100/80">
                            <span>{course.title}</span>
                            <ChevronLeft className="h-3 w-3 rotate-180" />
                            <span>Class {course.class || "7"}</span>
                            <ChevronLeft className="h-3 w-3 rotate-180" />
                            <span>Chapter {activeChapter?.order || 1}</span>
                        </div>

                        {/* Title */}
                        <h1 className="text-3xl font-bold tracking-tight">
                            {activeChapter?.title || "Chapter Title"}
                        </h1>

                        {/* Metadata */}
                        <div className="flex items-center gap-6 text-sm font-medium text-blue-50">
                            <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4" />
                                <span>{activeChapter?.durationMinutes || 45} min</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <BookOpen className="h-4 w-4" />
                                <span>{course.title}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tool Tabs */}
                <div className="flex shrink-0 items-center justify-around border-b border-slate-100 bg-white px-6">
                    <button
                        onClick={() => setActiveTab("brainbite")}
                        className={cn(
                            "flex items-center gap-2 border-b-2 px-4 py-4 text-sm font-semibold transition-colors",
                            activeTab === "brainbite"
                                ? "border-blue-600 text-blue-600"
                                : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-200"
                        )}
                    >
                        <Brain className="h-4 w-4" />
                        BrainBite
                    </button>
                    <button
                        onClick={() => setActiveTab("lesson-gen")}
                        className={cn(
                            "flex items-center gap-2 border-b-2 px-4 py-4 text-sm font-semibold transition-colors",
                            activeTab === "lesson-gen"
                                ? "border-blue-600 text-blue-600"
                                : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-200"
                        )}
                    >
                        <Atom className="h-4 w-4" />
                        AI Lesson Generator
                    </button>
                    <button
                        onClick={() => setActiveTab("quiz-gen")}
                        className={cn(
                            "flex items-center gap-2 border-b-2 px-4 py-4 text-sm font-semibold transition-colors",
                            activeTab === "quiz-gen"
                                ? "border-blue-600 text-blue-600"
                                : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-200"
                        )}
                    >
                        <FileText className="h-4 w-4" />
                        AI Quiz Generator
                    </button>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto bg-slate-50/50 p-6">
                    {/* Dynamic Content Based on Tab */}
                    <div className="flex h-full flex-col items-center justify-center rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-100 relative overflow-hidden">
                        {activeTab === "brainbite" && (
                            !brainBiteStarted ? (
                                <div className="flex flex-col items-center gap-4 text-center">
                                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-indigo-50 text-4xl animate-bounce duration-[2000ms]">
                                        🧠
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-800">Hi, I am Brainbite</h3>
                                    <p className="max-w-md text-sm text-slate-500">
                                        I'm your AI study companion. Let's start learning about {activeChapter?.title} together!
                                    </p>
                                    <button
                                        onClick={() => setBrainBiteStarted(true)}
                                        className="mt-4 rounded-full bg-amber-400 px-8 py-2.5 text-sm font-bold text-white shadow-lg shadow-amber-200 transition-transform hover:scale-105 active:scale-95"
                                    >
                                        Continue
                                    </button>
                                </div>
                            ) : (
                                <div className="flex h-full w-full flex-col">
                                    {/* Chat Header/Context */}
                                    <div className="flex flex-col items-center justify-center py-8">
                                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-3xl">
                                            🧠
                                        </div>
                                        <h3 className="mt-4 text-lg font-bold text-slate-800">How Plants Cook Food</h3>
                                        {/* Placeholder for dynamic topic or chapter title */}
                                    </div>

                                    {/* Chat Area (Empty for now/Placeholder) */}
                                    <div className="flex-1"></div>

                                    {/* Input Area */}
                                    <div className="mt-auto w-full max-w-2xl mx-auto relative">
                                        <div className="relative flex items-center">
                                            <input
                                                type="text"
                                                placeholder="Ask your question....."
                                                className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-6 pr-14 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                            />
                                            <button className="absolute right-2 p-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                                                <Send className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )
                        )}

                        {activeTab === "lesson-gen" && (
                            <div className="flex h-full w-full flex-col">
                                <div className="flex flex-col items-center justify-center py-8">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-50 text-3xl">
                                        ⚛️
                                    </div>
                                    <h3 className="mt-4 text-lg font-bold text-slate-800">Generate Lesson for {activeChapter?.title}</h3>
                                </div>
                                <div className="flex-1"></div>
                                <div className="mt-auto w-full max-w-2xl mx-auto relative">
                                    <div className="relative flex items-center">
                                        <input
                                            type="text"
                                            placeholder="Describe the lesson you want to generate..."
                                            className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-6 pr-14 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                        />
                                        <button className="absolute right-2 p-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                                            <Send className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "quiz-gen" && (
                            <div className="flex h-full w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                                {/* Configuration Panel (Left) */}
                                <div className="w-80 border-r border-slate-100 bg-blue-50/50 p-6 flex flex-col gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700">Subject</label>
                                        <div className="relative">
                                            <select className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500">
                                                <option>{course.title || "General Mathematics"}</option>
                                            </select>
                                            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700">Chapter</label>
                                        <div className="relative">
                                            <select className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500">
                                                <option>{activeChapter?.title || "Real Numbers"}</option>
                                            </select>
                                            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                        </div>
                                    </div>

                                    <div className="mt-auto flex gap-3">
                                        <button className="flex-1 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-md shadow-blue-200 transition-transform hover:scale-105 active:scale-95">
                                            Generate Quiz
                                        </button>
                                        <button className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-600 shadow-sm hover:bg-slate-50 transition-colors">
                                            Reset
                                        </button>
                                    </div>
                                </div>

                                {/* Results/Preview Panel (Right) */}
                                <div className="flex-1 bg-white p-8">
                                    <div className="flex h-full flex-col items-center justify-center text-center text-slate-400">
                                        <div className="mb-4 rounded-full bg-slate-50 p-4">
                                            <FileText className="h-8 w-8 text-slate-300" />
                                        </div>
                                        <p className="text-sm">Select options and generate a quiz to get started</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
