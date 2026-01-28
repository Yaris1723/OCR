"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface FileContextType {
    file: File | null;
    previewUrl: string | null;
    ocrResult: string;
    isProcessing: boolean;
    setFile: (file: File | null) => void;
    setPreviewUrl: (url: string | null) => void;
    setOcrResult: (text: string) => void;
    setIsProcessing: (isProcessing: boolean) => void;
}

const FileContext = createContext<FileContextType | undefined>(undefined);

export function FileProvider({ children }: { children: ReactNode }) {
    const [file, setFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [ocrResult, setOcrResult] = useState<string>("");
    const [isProcessing, setIsProcessing] = useState<boolean>(false);

    return (
        <FileContext.Provider
            value={{
                file,
                previewUrl,
                ocrResult,
                isProcessing,
                setFile,
                setPreviewUrl,
                setOcrResult,
                setIsProcessing,
            }}
        >
            {children}
        </FileContext.Provider>
    );
}

export function useFileContext() {
    const context = useContext(FileContext);
    if (context === undefined) {
        throw new Error("useFileContext must be used within a FileProvider");
    }
    return context;
}
