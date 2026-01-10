"use client";

import { usePageMeta } from "@/lib/usePageMeta";
import { useTranslate } from "@/lib/i18n";
import { SignupContent } from "@/components/auth/SignupContent";

export default function SignupPage() {
    const t = useTranslate();

    usePageMeta({
        title: t({ en: "Sign up", bn: "সাইন আপ" }),
        description: t({ en: "Create your HomeSchool account.", bn: "আপনার HomeSchool অ্যাকাউন্ট তৈরি করুন।" }),
    });

    const commonContainerClasses = "flex w-full flex-col justify-center bg-[linear-gradient(180deg,#FDF6E3_0%,#FBECC5_100%)] px-8 py-12 md:w-1/2 md:px-16 lg:px-24";

    return (
        <div className="flex min-h-screen w-full flex-col md:flex-row">
            {/* Left Side - Form Area */}
            <div className={commonContainerClasses}>
                <SignupContent />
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
