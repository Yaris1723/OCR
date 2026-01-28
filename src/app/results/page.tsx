"use client";

import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Copy, Download, FileText } from "lucide-react";
import { useFileContext } from "@/context/file-context";

export default function ResultsPage() {
    const router = useRouter();
    const { file, previewUrl, ocrResult } = useFileContext();
    const [activeTab, setActiveTab] = useState<"text" | "json">("text");

    // Redirect if no file context
    useEffect(() => {
        if (!file || !ocrResult) {
            // Optionally redirect back to upload if refreshed
            // router.push("/upload");
        }
    }, [file, ocrResult, router]);

    if (!file) {
        return (
            <div className="flex h-screen items-center justify-center">
                <p>No results found. <Link href="/upload" className="text-blue-600 underline">Upload a file</Link></p>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen flex-col bg-slate-50">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-8">
                <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Link href="/upload" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 hover:text-blue-600 hover:border-blue-200 transition-colors">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Conversion Complete</h1>
                            <p className="text-sm text-slate-500">{file.name} • {(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" className="gap-2">
                            <Download className="h-4 w-4" /> Download Text
                        </Button>
                        <Button className="gap-2" onClick={() => navigator.clipboard.writeText(ocrResult)}>
                            <Copy className="h-4 w-4" /> Copy Text
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-200px)] min-h-[500px]">
                    {/* Original View */}
                    <Card className="flex flex-col overflow-hidden bg-slate-200/50 border-slate-200">
                        <div className="border-b border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600">
                            Original Image
                        </div>
                        <div className="flex-1 flex items-center justify-center p-4 bg-slate-800/5 overflow-auto">
                            {/* Actual Image Preview */}
                            {previewUrl ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={previewUrl}
                                    alt="Uploaded Document"
                                    className="max-w-full max-h-full object-contain shadow-lg border border-slate-200"
                                />
                            ) : (
                                <p>Image not available</p>
                            )}
                        </div>
                    </Card>

                    {/* Converted View */}
                    <Card className="flex flex-col overflow-hidden border-slate-200 h-full">
                        <div className="flex items-center border-b border-slate-200 bg-white px-2">
                            <button
                                onClick={() => setActiveTab("text")}
                                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === "text" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-800"}`}
                            >
                                <FileText className="h-4 w-4" /> Extracted Text
                            </button>
                        </div>

                        <div className="flex-1 overflow-auto p-4 bg-white font-mono text-sm">
                            <pre className="whitespace-pre-wrap text-slate-700 font-sans leading-relaxed">
                                {ocrResult || "No text detected."}
                            </pre>
                        </div>
                    </Card>
                </div>
            </main>

            <Footer />
        </div>
    );
}
