"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Copy, Download, FileJson, FileText, Table as TableIcon } from "lucide-react";

const MOCK_TEXT = `INVOICE #INV-2024-001
Date: January 24, 2026
Due Date: February 24, 2026

Bill To:
Acme Corporation
123 Business Rd, Tech City, CA 94000

Description          Quantity    Rate    Amount
------------------------------------------------
Web Development      1           $5000   $5,000.00
Hosting Setup        1           $200    $200.00
Maintenance          12          $100    $1,200.00

Subtotal: $6,400.00
Tax (10%): $640.00
Total: $7,040.00

Thank you for your business!`;

const MOCK_JSON = {
    invoice_number: "INV-2024-001",
    date: "2026-01-24",
    due_date: "2026-02-24",
    recipient: {
        name: "Acme Corporation",
        address: "123 Business Rd, Tech City, CA 94000"
    },
    items: [
        { description: "Web Development", quantity: 1, rate: 5000, amount: 5000 },
        { description: "Hosting Setup", quantity: 1, rate: 200, amount: 200 },
        { description: "Maintenance", quantity: 12, rate: 100, amount: 1200 }
    ],
    subtotal: 6400,
    tax: 640,
    total: 7040
};

export default function ResultsPage() {
    const [activeTab, setActiveTab] = useState<"text" | "json" | "table">("text");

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
                            <p className="text-sm text-slate-500">scanned_invoice_001.pdf • 1.2 MB</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" className="gap-2">
                            <Download className="h-4 w-4" /> Download All
                        </Button>
                        <Button className="gap-2">
                            <Copy className="h-4 w-4" /> Copy Text
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[600px]">
                    {/* Original View */}
                    <Card className="flex flex-col overflow-hidden bg-slate-200/50 border-slate-200">
                        <div className="border-b border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600">
                            Original Document
                        </div>
                        <div className="flex-1 flex items-center justify-center p-8">
                            {/* Placeholder for PDF/Image */}
                            <div className="h-full w-full max-w-[400px] bg-white shadow-xl flex flex-col p-8 opacity-90 border border-slate-200 rotate-1">
                                <div className="h-4 w-32 bg-slate-800 mb-6"></div>
                                <div className="space-y-2 mb-8">
                                    <div className="h-2 w-full bg-slate-200"></div>
                                    <div className="h-2 w-2/3 bg-slate-200"></div>
                                </div>
                                <div className="border-t border-b border-slate-100 py-4 my-4 space-y-4">
                                    <div className="flex justify-between"><div className="h-2 w-20 bg-slate-200"></div><div className="h-2 w-10 bg-slate-200"></div></div>
                                    <div className="flex justify-between"><div className="h-2 w-20 bg-slate-200"></div><div className="h-2 w-10 bg-slate-200"></div></div>
                                    <div className="flex justify-between"><div className="h-2 w-20 bg-slate-200"></div><div className="h-2 w-10 bg-slate-200"></div></div>
                                </div>
                                <div className="mt-auto self-end h-4 w-24 bg-slate-800"></div>
                            </div>
                        </div>
                    </Card>

                    {/* Converted View */}
                    <Card className="flex flex-col overflow-hidden border-slate-200">
                        <div className="flex items-center border-b border-slate-200 bg-white px-2">
                            <button
                                onClick={() => setActiveTab("text")}
                                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === "text" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-800"}`}
                            >
                                <FileText className="h-4 w-4" /> Text
                            </button>
                            <button
                                onClick={() => setActiveTab("table")}
                                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === "table" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-800"}`}
                            >
                                <TableIcon className="h-4 w-4" /> Table
                            </button>
                            <button
                                onClick={() => setActiveTab("json")}
                                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === "json" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-800"}`}
                            >
                                <FileJson className="h-4 w-4" /> JSON
                            </button>
                        </div>

                        <div className="flex-1 overflow-auto p-4 bg-white font-mono text-sm">
                            {activeTab === "text" && (
                                <pre className="whitespace-pre-wrap text-slate-700">{MOCK_TEXT}</pre>
                            )}

                            {activeTab === "json" && (
                                <pre className="whitespace-pre-wrap text-slate-700">{JSON.stringify(MOCK_JSON, null, 2)}</pre>
                            )}

                            {activeTab === "table" && (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="border-b border-slate-200 bg-slate-50">
                                                <th className="p-2 font-semibold">Description</th>
                                                <th className="p-2 font-semibold">Quantity</th>
                                                <th className="p-2 font-semibold">Rate</th>
                                                <th className="p-2 font-semibold">Amount</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {MOCK_JSON.items.map((item, i) => (
                                                <tr key={i} className="border-b border-slate-100">
                                                    <td className="p-2">{item.description}</td>
                                                    <td className="p-2">{item.quantity}</td>
                                                    <td className="p-2">${item.rate}</td>
                                                    <td className="p-2">${item.amount}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                        <tfoot>
                                            <tr className="font-bold bg-slate-50">
                                                <td colSpan={3} className="p-2 text-right">Total</td>
                                                <td className="p-2">${MOCK_JSON.total}</td>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>
                            )}
                        </div>
                    </Card>
                </div>
            </main>

            <Footer />
        </div>
    );
}
