"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { motion } from "framer-motion";
import { FileText, Loader2, ScanLine, Smartphone, Zap } from "lucide-react";

const steps = [
    { id: 1, text: "Uploading secure document...", icon: FileText },
    { id: 2, text: "Analyzing page layout & structure...", icon: ScanLine },
    { id: 3, text: "Extracting text using Optical Character Recognition...", icon: Zap },
    { id: 4, text: "Formatting machine-readable output...", icon: Smartphone },
];

export default function ProcessingPage() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(0);

    useEffect(() => {
        const processSteps = async () => {
            // Step 1
            await new Promise(r => setTimeout(r, 1500));
            setCurrentStep(1);

            // Step 2
            await new Promise(r => setTimeout(r, 2000));
            setCurrentStep(2);

            // Step 3
            await new Promise(r => setTimeout(r, 2000));
            setCurrentStep(3);

            // Step 4
            await new Promise(r => setTimeout(r, 1500));

            // Complete
            router.push("/results");
        };

        processSteps();
    }, [router]);

    return (
        <div className="flex min-h-screen flex-col bg-slate-50">
            <Navbar />

            <main className="flex-1 flex flex-col items-center justify-center p-4">
                <div className="max-w-md w-full text-center">
                    <div className="relative mb-12 h-32 w-32 mx-auto flex items-center justify-center">
                        {/* Pulsing rings */}
                        <div className="absolute inset-0 rounded-full bg-blue-100 animate-ping opacity-75"></div>
                        <div className="absolute inset-2 rounded-full bg-blue-50 animate-pulse"></div>
                        <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-lg border border-blue-100 text-blue-600">
                            <Loader2 className="h-10 w-10 animate-spin" />
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Processing Document</h2>
                    <p className="text-slate-500 mb-8">Please wait while our AI transforms your file.</p>

                    <div className="space-y-4 text-left">
                        {steps.map((step, index) => {
                            const isActive = index === currentStep;
                            const isCompleted = index < currentStep;
                            const isPending = index > currentStep;

                            return (
                                <motion.div
                                    key={step.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`
                    flex items-center gap-4 p-4 rounded-xl border transition-all duration-500
                    ${isActive ? "bg-white border-blue-200 shadow-md scale-105" : "bg-slate-50/50 border-transparent"}
                    ${isPending ? "opacity-50" : "opacity-100"}
                  `}
                                >
                                    <div className={`
                    flex h-8 w-8 items-center justify-center rounded-full transition-colors
                    ${isActive ? "bg-blue-600 text-white" : isCompleted ? "bg-green-500 text-white" : "bg-slate-200 text-slate-400"}
                  `}>
                                        <step.icon className="h-4 w-4" />
                                    </div>
                                    <span className={`text-sm font-medium ${isActive ? "text-blue-700" : isCompleted ? "text-green-700" : "text-slate-500"}`}>
                                        {step.text}
                                    </span>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </main>
        </div>
    );
}
