"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { motion } from "framer-motion";
import { FileText, Loader2, ScanLine, Smartphone, Zap } from "lucide-react";
import { useFileContext } from "@/context/file-context";
import Tesseract from 'tesseract.js';

const steps = [
    { id: 1, text: "Initializing OCR Engine...", icon: FileText },
    { id: 2, text: "Analyzing Image Layout...", icon: ScanLine },
    { id: 3, text: "Recognizing Text Content...", icon: Zap },
    { id: 4, text: "Finalizing Results...", icon: Smartphone },
];

function ProcessingContent() {
    const router = useRouter();
    const { file, previewUrl, setOcrResult } = useFileContext();
    const [currentStep, setCurrentStep] = useState(0);
    const [progress, setProgress] = useState(0);
    const [statusText, setStatusText] = useState("Initializing...");

    useEffect(() => {
        if (!file || !previewUrl) {
            router.push("/upload");
            return;
        }

        const performOCR = async () => {
            try {
                setCurrentStep(1);
                setStatusText("Loading Tesseract Core...");

                const worker = await Tesseract.createWorker('eng', 1, {
                    logger: (m: any) => {
                        if (m.status === 'recognizing text') {
                            setProgress(m.progress);
                            setStatusText(`Recognizing: ${(m.progress * 100).toFixed(0)}%`);
                            setCurrentStep(3);
                        } else if (m.status) {
                            setStatusText(m.status);
                        }
                    }
                });

                setCurrentStep(2);

                const { data: { text } } = await worker.recognize(previewUrl);

                setCurrentStep(4);
                setOcrResult(text);
                await worker.terminate();

                // Brief pause to show completion
                setTimeout(() => {
                    router.push("/results");
                }, 1000);

            } catch (error) {
                console.error("OCR Error:", error);
                setStatusText("Error occurred during processing.");
            }
        };

        performOCR();
    }, [file, previewUrl, router, setOcrResult]);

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

                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Processing {file?.name}</h2>
                    <p className="text-slate-500 mb-8">{statusText}</p>

                    {/* Progress Bar */}
                    <div className="w-full bg-slate-200 rounded-full h-2.5 mb-8">
                        <div className="bg-blue-600 h-2.5 rounded-full transition-all duration-300" style={{ width: `${progress * 100}%` }}></div>
                    </div>

                    <div className="space-y-4 text-left">
                        {steps.map((step, index) => {
                            const isActive = index + 1 === currentStep;
                            const isCompleted = index + 1 < currentStep;

                            return (
                                <motion.div
                                    key={step.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`
                    flex items-center gap-4 p-4 rounded-xl border transition-all duration-500
                    ${isActive ? "bg-white border-blue-200 shadow-md scale-105" : "bg-slate-50/50 border-transparent"}
                    ${!isActive && !isCompleted ? "opacity-50" : "opacity-100"}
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

export default function ProcessingPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ProcessingContent />
        </Suspense>
    );
}
