"use client";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { supabase } from "@/lib/supabaseClient";
import { useTranslate } from "@/lib/i18n";
import { countryCodes } from "@/lib/countryCodes";
import { Loader2, Phone, Mail, Eye, EyeOff } from "lucide-react";

type SignupView = "choose" | "email" | "phone" | "otp";

interface SignupContentProps {
    onSignInClick?: () => void;
}

export function SignupContent({ onSignInClick }: SignupContentProps) {
    const t = useTranslate();
    const navigate = useNavigate();

    const [view, setView] = useState<SignupView>("choose");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [countryCode, setCountryCode] = useState("+880");
    const [otp, setOtp] = useState(["", "", "", ""]);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [agreed, setAgreed] = useState(false);

    const handleEmailSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!agreed) {
            setError("You must agree to the terms and privacy policy.");
            return;
        }
        setLoading(true);
        setError(null);
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) {
            setError(error.message);
            setLoading(false);
        } else {
            navigate("/dashboard");
        }
    };

    const handlePhoneSignup = async () => {
        setLoading(true);
        // Simulate Supabase/OTP call
        setTimeout(() => {
            setLoading(false);
            setView("otp");
        }, 1000);
    };

    const headerWithLines = (
        <div className="flex items-center gap-4 text-slate-800 mb-6">
            <div className="h-px flex-1 bg-slate-400"></div>
            <h2 className="text-lg font-medium whitespace-nowrap">{t({ en: "Sign Up", bn: "সাইন আপ" })}</h2>
            <div className="h-px flex-1 bg-slate-400"></div>
        </div>
    );

    return (
        <div className="mx-auto w-full max-w-md">
            {/* Logo */}


            {/* VIEW: CHOOSE METHOD */}
            {view === "choose" && (
                <div className="mx-auto w-full max-w-md space-y-6">
                    <div className="mb-8 flex justify-center">
                        <img src="/logo.png" alt="HomeSchool" className="h-16 w-auto" />
                    </div>

                    <h2 className="text-center text-3xl font-bold text-slate-900 mb-10">
                        {t({ en: "Create your account with", bn: "অ্যাকাউন্ট তৈরি করুন" })}
                    </h2>

                    <button
                        onClick={() => setView("phone")}
                        className="flex w-full items-center justify-center gap-4 rounded-3xl bg-white p-5 text-lg font-bold text-slate-900 shadow-sm transition hover:bg-slate-50 hover:shadow-md border border-transparent hover:border-slate-100"
                    >
                        <Phone className="h-6 w-6" />
                        {t({ en: "Continue With Number", bn: "মোবাইল নম্বর দিয়ে চালিয়ে যান" })}
                    </button>

                    <button
                        onClick={() => setView("email")}
                        className="flex w-full items-center justify-center gap-4 rounded-3xl bg-white p-5 text-lg font-bold text-slate-900 shadow-sm transition hover:bg-slate-50 hover:shadow-md border border-transparent hover:border-slate-100"
                    >
                        <Mail className="h-6 w-6" />
                        {t({ en: "Continue With Email", bn: "ইমেইল দিয়ে চালিয়ে যান" })}
                    </button>

                    <div className="text-center text-base font-bold text-slate-900 mt-8">
                        {t({ en: "Already have an account ?", bn: "অ্যাকাউন্ট আছে?" })}{" "}
                        {onSignInClick ? (
                            <button type="button" onClick={onSignInClick} className="text-[#2563EB] hover:underline uppercase">
                                {t({ en: "SIGN IN", bn: "সাইন ইন" })}
                            </button>
                        ) : (
                            <Link to="/login" className="text-[#2563EB] hover:underline uppercase">
                                {t({ en: "SIGN IN", bn: "সাইন ইন" })}
                            </Link>
                        )}
                    </div>
                </div>
            )}

            {/* VIEW: EMAIL SIGNUP */}
            {view === "email" && (
                <form onSubmit={handleEmailSignup} className="mx-auto w-full max-w-md space-y-5">
                    <div className="mb-8 flex justify-center">
                        <img src="/logo.png" alt="HomeSchool" className="h-16 w-auto" />
                    </div>

                    {headerWithLines}

                    {error && (
                        <div className="rounded-lg bg-red-100 p-3 text-sm text-red-600 text-center">
                            {error}
                        </div>
                    )}

                    <div className="space-y-4">
                        <input
                            placeholder={t({ en: "Email", bn: "ইমেইল" })}
                            className="h-12 w-full rounded-2xl border border-slate-800 bg-white px-4 text-slate-900 placeholder:text-slate-500 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder={t({ en: "Password", bn: "পাসওয়ার্ড" })}
                                className="h-12 w-full rounded-2xl border border-slate-800 bg-white px-4 text-slate-900 placeholder:text-slate-500 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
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

                    <div className="flex items-start gap-3">
                        <div className="flex h-6 items-center">
                            <input
                                id="terms"
                                type="checkbox"
                                className="h-4 w-4 rounded border-slate-800 text-[#2563EB] focus:ring-[#2563EB]"
                                checked={agreed}
                                onChange={(e) => setAgreed(e.target.checked)}
                            />
                        </div>
                        <label htmlFor="terms" className="text-sm text-slate-900 leading-tight pt-1">
                            {t({ en: "I agree to the terms and condition and the privacy policy", bn: "আমি শর্তাবলী এবং গোপনীয়তা নীতির সাথে সম্মত" })}
                        </label>
                    </div>

                    <Button
                        type="submit"
                        disabled={loading}
                        className="mt-6 h-12 w-full rounded-2xl bg-[#2563EB] text-lg font-bold text-white hover:bg-[#1d4ed8]"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : t({ en: "Create your account", bn: "অ্যাকাউন্ট তৈরি করুন" })}
                    </Button>
                </form>
            )}

            {/* VIEW: PHONE SIGNUP */}
            {view === "phone" && (
                <div className="mx-auto w-full max-w-md space-y-6">
                    <div className="mb-8 flex justify-center">
                        <img src="/logo.png" alt="HomeSchool" className="h-16 w-auto" />
                    </div>

                    {headerWithLines}

                    <div className="flex bg-white rounded-2xl border border-slate-800 overflow-hidden h-12">
                        <div className="flex items-center border-r border-slate-300 bg-white px-3">
                            <select
                                value={countryCode}
                                onChange={(e) => setCountryCode(e.target.value)}
                                className="h-full bg-transparent text-sm font-bold text-slate-900 outline-none cursor-pointer max-w-[100px]"
                            >
                                {countryCodes.map((country) => (
                                    <option key={country.code} value={country.dial_code}>
                                        {country.flag} {country.dial_code}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <input
                            type="tel"
                            className="flex-1 border-none bg-transparent px-3 text-slate-900 font-medium focus:outline-none focus:ring-0"
                            placeholder="01712345678"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </div>

                    <Button onClick={handlePhoneSignup} disabled={loading} className="mt-6 h-12 w-full rounded-2xl bg-[#2563EB] text-lg font-bold text-white hover:bg-[#1d4ed8] uppercase">
                        {loading ? <Loader2 className="animate-spin" /> : t({ en: "GET OTP", bn: "ওটিপি নিন" })}
                    </Button>

                    <div className="text-center text-sm font-bold text-slate-900 mt-6">
                        {t({ en: "Already have an account ?", bn: "অ্যাকাউন্ট আছে?" })}{" "}
                        {onSignInClick ? (
                            <button type="button" onClick={onSignInClick} className="text-[#2563EB] hover:underline uppercase">
                                {t({ en: "SIGN IN", bn: "সাইন ইন" })}
                            </button>
                        ) : (
                            <Link to="/login" className="text-[#2563EB] hover:underline uppercase">
                                {t({ en: "SIGN IN", bn: "সাইন ইন" })}
                            </Link>
                        )}
                    </div>
                </div>
            )}

            {/* VIEW: OTP VERIFICATION */}
            {view === "otp" && (
                <div className="mx-auto w-full max-w-md space-y-6 text-center">
                    <div className="mb-8 flex justify-center">
                        <img src="/logo.png" alt="HomeSchool" className="h-16 w-auto" />
                    </div>

                    <h2 className="text-3xl font-bold text-slate-900">
                        {t({ en: "OTP Verification", bn: "ওটিপি যাচাইকরণ" })}
                    </h2>
                    <p className="text-sm font-medium text-slate-800 max-w-xs mx-auto">
                        {t({ en: "Please enter the OTP sent to your Phone number to complete your verfication", bn: "আপনার যাচাইকরণ সম্পন্ন করতে আপনার ফোন নম্বরে পাঠানো ওটিপি দিন" })}
                    </p>

                    <div className="flex justify-center gap-4 my-8">
                        {otp.map((digit, idx) => (
                            <input
                                key={idx}
                                className="h-14 w-14 rounded-lg border-4 border-slate-900 text-center text-2xl font-bold bg-transparent focus:border-[#2563EB] focus:outline-none"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => {
                                    const newOtp = [...otp];
                                    newOtp[idx] = e.target.value;
                                    setOtp(newOtp);
                                    if (e.target.value && idx < 3) {
                                        const nextInput = e.target.nextElementSibling as HTMLInputElement;
                                        if (nextInput) nextInput.focus();
                                    }
                                }}
                            />
                        ))}
                    </div>

                    <div className="flex flex-col items-start pl-2 gap-1 text-sm font-medium text-slate-900">
                        <p>Remaining time : <span className="font-bold text-white">01:59s</span></p>
                        <p>Didn’t got the code? <button className="font-bold hover:underline">Resend</button></p>
                    </div>

                    <Button className="mt-6 h-12 w-full rounded-2xl bg-[#2563EB] text-xl font-bold text-white hover:bg-[#1d4ed8]">
                        {t({ en: "Verify", bn: "যাচাই করুন" })}
                    </Button>

                </div>
            )}
        </div>
    );
}
