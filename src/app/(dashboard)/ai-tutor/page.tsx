"use client";

import { useTranslate } from "@/lib/i18n";
import { Brain, MessageSquare, Send } from "lucide-react";

export default function AiTutorPage() {
    const t = useTranslate();

    return (
        <div className="flex h-[calc(100vh-8rem)] flex-col bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden">
            {/* Chat Header */}
            <div className="bg-white px-6 py-4 border-b border-slate-200 flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                    <Brain className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                    <h2 className="font-bold text-slate-900">AI Tutor</h2>
                    <p className="text-xs text-slate-500">Always here to help you learn</p>
                </div>
            </div>

            {/* Chat Area (Empty State) */}
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-50/50">
                <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                    <MessageSquare className="h-12 w-12 text-slate-300" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    Ask me anything!
                </h3>
                <p className="text-slate-500 max-w-md">
                    I can help you with your homework, explain complex topics, or just chat about what you're learning.
                </p>
            </div>

            {/* Input Area */}
            <div className="bg-white p-4 border-t border-slate-200">
                <div className="relative max-w-3xl mx-auto">
                    <input
                        type="text"
                        placeholder="Type your question here..."
                        className="w-full h-12 rounded-full border border-slate-200 pl-6 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                    <button className="absolute right-3 top-1.5 h-9 w-9 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                        <Send className="h-4 w-4 text-white ml-0.5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
