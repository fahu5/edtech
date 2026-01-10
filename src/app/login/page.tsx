"use client";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { usePageMeta } from "@/lib/usePageMeta";
import { supabase } from "@/lib/supabaseClient";
import { useTranslate } from "@/lib/i18n";
import { Loader2, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
    const t = useTranslate();
    const navigate = useNavigate();

    usePageMeta({
        title: t({ en: "Login", bn: "লগইন" }),
        description: t({ en: "Login to your HomeSchool account.", bn: "আপনার HomeSchool অ্যাকাউন্টে লগইন করুন।" }),
    });

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
            setError(error.message);
            setLoading(false);
        } else {
            navigate("/dashboard");
        }
    };

    const commonContainerClasses = "flex w-full flex-col justify-center bg-[linear-gradient(180deg,#FDF6E3_0%,#FBECC5_100%)] px-8 py-12 md:w-1/2 md:px-16 lg:px-24";
    const styles = {
        inputStr: "h-12 w-full rounded-2xl border border-slate-800 bg-white px-5 text-slate-900 placeholder:text-slate-500 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB] text-base font-medium",
        buttonStr: "mt-6 h-12 w-full rounded-2xl bg-[#2563EB] text-xl font-bold text-white hover:bg-[#1d4ed8]",
    };

    return (
        <div className="flex min-h-screen w-full flex-col md:flex-row">
            {/* Left Side - Form Area */}
            <div className={commonContainerClasses}>
                <div className="mx-auto w-full max-w-md">
                    {/* Logo */}
                    <div className="mb-6 flex justify-center">
                        <Link to="/">
                            <img src="/logo.png" alt="HomeSchool" className="h-16 w-auto" />
                        </Link>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="flex items-center gap-4 text-slate-800 mb-8">
                            <div className="h-px flex-1 bg-slate-400"></div>
                            <h2 className="text-xl font-medium whitespace-nowrap">{t({ en: "Sign In", bn: "সাইন ইন" })}</h2>
                            <div className="h-px flex-1 bg-slate-400"></div>
                        </div>

                        {error && (
                            <div className="rounded-lg bg-red-100 p-3 text-sm text-red-600 text-center">
                                {error}
                            </div>
                        )}

                        <div className="space-y-5">
                            <input
                                placeholder={t({ en: "Email", bn: "ইমেইল" })}
                                className={styles.inputStr}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder={t({ en: "Password", bn: "পাসওয়ার্ড" })}
                                    className={styles.inputStr}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    name="remember-me"
                                    type="checkbox"
                                    className="h-4 w-4 rounded border-gray-300 text-[#2563EB] focus:ring-[#2563EB]"
                                />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-900">
                                    {t({ en: "Remember me", bn: "আমাকে মনে রাখুন" })}
                                </label>
                            </div>
                            <Link to="/forgot-password" className="text-[#2563EB] text-sm font-semibold hover:underline">
                                {t({ en: "Forget Password?", bn: "পাসওয়ার্ড ভুলে গেছেন?" })}
                            </Link>
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className={styles.buttonStr}
                        >
                            {loading ? <Loader2 className="animate-spin" /> : t({ en: "Sign In", bn: "সাইন ইন" })}
                        </Button>

                        <div className="text-center text-sm font-bold text-slate-900 mt-6">
                            {t({ en: "Don't have any account ?", bn: "অ্যাকাউন্ট নেই?" })}{" "}
                            <Link to="/signup" className="text-[#2563EB] hover:underline uppercase">
                                {t({ en: "SIGN UP", bn: "সাইন আপ" })}
                            </Link>
                        </div>
                    </form>
                </div>
            </div>

            {/* Right Side - Illustration */}
            <div className="hidden w-1/2 items-center justify-center bg-white md:flex">
                <div className="relative flex h-full w-full items-center justify-center p-16">
                    <img
                        src="/figma/auth-illustration.png"
                        alt="Student Illustration"
                        className="max-h-[75%] w-auto object-contain"
                    />
                </div>
            </div>
        </div>
    );
}
