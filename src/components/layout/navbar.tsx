import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CopyIcon, FileTextIcon } from "lucide-react";

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl text-blue-600">
                    <FileTextIcon className="h-6 w-6" />
                    <span>SmartDoc AI</span>
                </Link>
                <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
                    <Link href="/#how-it-works" className="hover:text-blue-600 transition-colors">How It Works</Link>
                    <Link href="/#use-cases" className="hover:text-blue-600 transition-colors">Use Cases</Link>
                    <Link href="#" className="hover:text-blue-600 transition-colors">Pricing</Link>
                </nav>
                <div className="flex items-center gap-4">
                    <Link href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600 hidden sm:block">
                        Log in
                    </Link>
                    <Button asChild size="sm">
                        <Link href="/upload">Get Started</Link>
                    </Button>
                </div>
            </div>
        </header>
    );
}
