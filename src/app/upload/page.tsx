"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, FileIcon, UploadCloud } from "lucide-react";
import { useFileContext } from "@/context/file-context";

export default function UploadPage() {
    const router = useRouter();
    const { setFile, setPreviewUrl, setOcrResult } = useFileContext();
    const [isDragging, setIsDragging] = useState(false);
    const [localFile, setLocalFile] = useState<File | null>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const processFile = (file: File) => {
        setLocalFile(file);
        setFile(file);
        // Create preview URL for the image
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
        // Reset previous OCR results
        setOcrResult("");
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            processFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            processFile(e.target.files[0]);
        }
    };

    const handleProcess = () => {
        if (localFile) {
            router.push("/processing");
        }
    };

    return (
        <div className="flex min-h-screen flex-col bg-slate-50">
            <Navbar />

            <main className="flex-1 flex items-center justify-center p-4">
                <div className="max-w-xl w-full">
                    <Link href="/" className="inline-flex items-center text-sm text-slate-500 hover:text-slate-900 mb-6 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                    </Link>

                    <Card className="border-slate-200 shadow-xl">
                        <CardHeader className="text-center">
                            <CardTitle className="text-2xl">Upload Image for OCR</CardTitle>
                            <CardDescription>
                                Support for JPG, PNG, BMP, and TIFF images
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {localFile ? (
                                <div className="mb-6 rounded-lg border border-slate-200 bg-slate-50 p-4 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                                            <FileIcon className="h-5 w-5" />
                                        </div>
                                        <div className="text-sm">
                                            <p className="font-medium text-slate-900">{localFile.name}</p>
                                            <p className="text-slate-500">{(localFile.size / 1024 / 1024).toFixed(2)} MB</p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="sm" onClick={() => { setLocalFile(null); setFile(null); setPreviewUrl(null); }} className="text-red-500 hover:text-red-600 hover:bg-red-50">
                                        Remove
                                    </Button>
                                </div>
                            ) : (
                                <div
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                    onDrop={handleDrop}
                                    className={`
                    group relative mt-2 flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-12 text-center transition-all
                    ${isDragging ? "border-blue-500 bg-blue-50" : "border-slate-300 hover:border-slate-400 hover:bg-slate-50"}
                  `}
                                >
                                    <input
                                        type="file"
                                        className="absolute inset-0 z-10 cursor-pointer opacity-0"
                                        onChange={handleFileSelect}
                                        accept="image/*,.pdf"
                                    />
                                    <div className="mb-4 rounded-full bg-slate-100 p-4 group-hover:bg-blue-100 transition-colors">
                                        <UploadCloud className={`h-8 w-8 text-slate-400 group-hover:text-blue-600 transition-colors ${isDragging ? "text-blue-600" : ""}`} />
                                    </div>
                                    <p className="mb-2 text-sm font-semibold text-slate-900">
                                        Click to upload or drag and drop
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        JPG, PNG, TIFF or PDF(image-based)
                                    </p>
                                </div>
                            )}

                            <Button
                                className="w-full mt-6"
                                size="lg"
                                onClick={handleProcess}
                                disabled={!localFile}
                            >
                                Start Processing
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </main>

            <Footer />
        </div>
    );
}
