import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Loader2, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useTranslate } from "@/lib/i18n";
import { supabase } from "@/lib/supabaseClient";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth";
import { SignupContent } from "@/components/auth/SignupContent";

// Simplified logic: main views are just login or signup. 
// SignupContent manages its own sub-views (choose/email/phone/otp).
type ModalView = "login" | "signup";

export function AuthModal() {
    const { authModal, closeAuthModal } = useAuth();
    const { isOpen, view: initialView } = authModal;

    // Use a local view state that defaults based on the initialView from context
    // If initialView is any string starting with "signup", we show "signup".
    const [view, setView] = useState<ModalView>("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const t = useTranslate();
    const navigate = useNavigate();

    useEffect(() => {
        if (isOpen) {
            if (initialView && initialView.startsWith("signup")) {
                setView("signup");
            } else {
                setView("login");
            }
            setError(null);
            setLoading(false);
        }
    }, [isOpen, initialView]);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError(error.message);
            setLoading(false);
        } else {
            closeAuthModal();
            navigate("/dashboard");
        }
    };

    // Check if we are in signup mode to determine layout classes if needed? 
    // The layout is consistent (Left side form, Right side illustration).

    const styles = {
        inputStr: "h-12 w-full rounded-2xl border border-slate-800 bg-white px-5 text-slate-900 placeholder:text-slate-500 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB] text-base font-medium",
        buttonStr: "mt-6 h-12 w-full rounded-2xl bg-[#2563EB] text-xl font-bold text-white hover:bg-[#1d4ed8]",
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeAuthModal}
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.95, opacity: 0 }}
                        className="relative z-10 w-full max-w-5xl min-h-[600px] overflow-hidden rounded-3xl bg-white shadow-2xl"
                    >
                        <div className="grid h-full md:grid-cols-2">
                            {/* Left Side - Form Area - BEIGE GRADIENT */}
                            <div className="relative flex flex-col justify-center bg-[linear-gradient(180deg,#FDF6E3_0%,#FBECC5_100%)] px-8 py-12 md:px-12 md:py-16 h-full">
                                <button
                                    onClick={closeAuthModal}
                                    className="absolute left-6 top-6 rounded-full p-2 text-slate-700 hover:bg-black/5 z-20"
                                >
                                    <X className="h-6 w-6" />
                                </button>

                                <AnimatePresence mode="wait">
                                    {/* VIEW: LOGIN */}
                                    {view === "login" && (
                                        <motion.div
                                            key="login"
                                            initial={{ x: -20, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            exit={{ x: 20, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="w-full"
                                        >
                                            <div className="mx-auto w-full max-w-md space-y-6">
                                                <div className="mb-8 flex justify-center">
                                                    <img src="/logo.png" alt="HomeSchool" className="h-16 w-auto" />
                                                </div>

                                                <form onSubmit={handleLogin} className="space-y-6">
                                                    {/* Header with lines */}
                                                    <div className="flex items-center gap-4 text-slate-800 mb-8">
                                                        <div className="h-px flex-1 bg-slate-400"></div>
                                                        <h2 className="text-xl font-medium text-slate-800 whitespace-nowrap">{t({ en: "Sign In", bn: "সাইন ইন" })}</h2>
                                                        <div className="h-px flex-1 bg-slate-400"></div>
                                                    </div>

                                                    {error && (
                                                        <div className="rounded-lg bg-red-100 p-3 text-sm text-red-600 text-center">
                                                            {error}
                                                        </div>
                                                    )}

                                                    <div className="space-y-5">
                                                        <Input
                                                            placeholder={t({ en: "Email/ Mobile Number", bn: "ইমেইল / মোবাইল নম্বর" })}
                                                            className={styles.inputStr}
                                                            value={email}
                                                            onChange={(e) => setEmail(e.target.value)}
                                                        />
                                                        <div className="relative">
                                                            <Input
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
                                                                id="remember-me-modal"
                                                                type="checkbox"
                                                                className="h-4 w-4 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                                                            />
                                                            <label htmlFor="remember-me-modal" className="ml-2 block text-sm text-slate-900">
                                                                {t({ en: "Remember me", bn: "আমাকে মনে রাখুন" })}
                                                            </label>
                                                        </div>
                                                        <a href="/forgot-password" onClick={(e) => { e.preventDefault(); closeAuthModal(); navigate("/forgot-password"); }} className="text-[#2563EB] text-sm font-semibold hover:underline">
                                                            {t({ en: "Forget Password?", bn: "পাসওয়ার্ড ভুলে গেছেন?" })}
                                                        </a>
                                                    </div>

                                                    <Button type="submit" disabled={loading} className="mt-4 h-12 w-full rounded-2xl bg-[#2563EB] text-xl font-bold text-white hover:bg-[#1d4ed8]">
                                                        {loading ? <Loader2 className="animate-spin" /> : t({ en: "Sign In", bn: "সাইন ইন" })}
                                                    </Button>

                                                    <div className="text-center text-sm font-bold text-slate-900 mt-6">
                                                        {t({ en: "Don't have any account ?", bn: "অ্যাকাউন্ট নেই?" })}{" "}
                                                        <button type="button" onClick={() => setView("signup")} className="text-[#2563EB] hover:underline uppercase">
                                                            {t({ en: "SIGN UP", bn: "সাইন আপ" })}
                                                        </button>
                                                    </div>
                                                </form>
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* VIEW: SIGNUP - Uses Shared Component */}
                                    {view === "signup" && (
                                        <motion.div
                                            key="signup"
                                            initial={{ x: 20, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            exit={{ x: -20, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="w-full"
                                        >
                                            <SignupContent
                                                onSignInClick={() => setView("login")}
                                            />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Right Side - Illustration - WHITE BACKGROUND */}
                            <div className="hidden items-center justify-center bg-white md:flex">
                                <div className="relative flex h-full w-full items-center justify-center p-0">
                                    <img
                                        src="/figma/auth-popup-new.png"
                                        alt="Student Illustration"
                                        className="max-h-full max-w-full object-contain"
                                    />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
