import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ArrowRight, CheckCircle2, FileText, Lock, ScanLine, Upload, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/40 via-transparent to-transparent" />
          <div className="container relative z-10 mx-auto px-4 text-center">
            <div className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600 mb-6">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2 animate-pulse"></span>
              v2.0 Now Available with AI Structuring
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:text-7xl mb-6">
              Convert Any Document into <br className="hidden md:block" />
              <span className="text-blue-600">Machine-Readable Data</span> Instantly
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-slate-600 mb-10">
              Turn scanned PDFs, images, handwritten files, and legacy documents into editable, searchable, structured data using advanced AI.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="h-12 px-8 text-base">
                <Link href="/upload">
                  Upload Document <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="h-12 px-8 text-base">
                <Link href="#how-it-works">See How It Works</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="border-y border-slate-100 bg-slate-50/50 py-12">
          <div className="container mx-auto px-4">
            <p className="text-center text-sm font-medium text-slate-500 mb-8">TRUSTED BY INNOVATIVE TEAMS</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-center opacity-60 grayscale hover:grayscale-0 transition-all">
              {/* Placeholders for logos */}
              <div className="flex items-center justify-center gap-2 font-bold text-xl"><ScanLine /> ACME Corp</div>
              <div className="flex items-center justify-center gap-2 font-bold text-xl"><Zap /> BoltLogic</div>
              <div className="flex items-center justify-center gap-2 font-bold text-xl"><Lock /> SecureData</div>
              <div className="flex items-center justify-center gap-2 font-bold text-xl"><FileText /> DocuFlow</div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-4">How It Works</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">Three simple steps to transform your static documents into dynamic data.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-12 relative">
              {[
                {
                  step: "01",
                  title: "Upload Document",
                  desc: "Drag & drop or snap a photo of your document. We support PDF, PNG, JPG, and more.",
                  icon: Upload
                },
                {
                  step: "02",
                  title: "AI Processing",
                  desc: "Our advanced OCR & NLP engine analyzes layout, extracts text, and structures data.",
                  icon: Zap
                },
                {
                  step: "03",
                  title: "Download Data",
                  desc: "Get your data in structured JSON, CSV, or edible text formats instantly.",
                  icon: FileText
                }
              ].map((item, i) => (
                <div key={i} className="relative flex flex-col items-center text-center group">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <item.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section id="use-cases" className="py-24 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-4">Built for Every Industry</h2>
              <p className="text-lg text-slate-600 max-w-2xl">From healthcare to finance, SmartDoc AI handles the complexities of your documents.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                "Healthcare Records", "Legal Contracts", "Financial Invoices",
                "Government Forms", "Academic Research", "Supply Chain Docs"
              ].map((useCase, i) => (
                <div key={i} className="flex items-start gap-4 p-6 rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">{useCase}</h4>
                    <p className="text-sm text-slate-500">Automate extraction and ensure compliance with high-accuracy conversion.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-blue-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">Start Converting Documents in Seconds</h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-10">
              Join thousands of businesses streamlining their document workflows with SmartDoc AI.
            </p>
            <Button asChild size="lg" variant="secondary" className="h-14 px-10 text-lg font-semibold text-blue-700 hover:text-blue-800">
              <Link href="/upload">Get Started Free</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
