import Link from "next/link";
import { FileTextIcon } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-white py-12 md:py-16">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-1">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl text-blue-600 mb-4">
                        <FileTextIcon className="h-6 w-6" />
                        <span>SmartDoc AI</span>
                    </Link>
                    <p className="text-sm text-slate-500 leading-relaxed">
                        Transforming static documents into intelligent, machine-readable data with advanced AI and OCR technology.
                    </p>
                </div>

                <div>
                    <h4 className="font-semibold text-slate-900 mb-4">Product</h4>
                    <ul className="space-y-2 text-sm text-slate-600">
                        <li><Link href="#" className="hover:text-blue-600">Features</Link></li>
                        <li><Link href="#" className="hover:text-blue-600">Pricing</Link></li>
                        <li><Link href="#" className="hover:text-blue-600">API</Link></li>
                        <li><Link href="#" className="hover:text-blue-600">Integration</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold text-slate-900 mb-4">Company</h4>
                    <ul className="space-y-2 text-sm text-slate-600">
                        <li><Link href="#" className="hover:text-blue-600">About Us</Link></li>
                        <li><Link href="#" className="hover:text-blue-600">Careers</Link></li>
                        <li><Link href="#" className="hover:text-blue-600">Blog</Link></li>
                        <li><Link href="#" className="hover:text-blue-600">Contact</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold text-slate-900 mb-4">Legal</h4>
                    <ul className="space-y-2 text-sm text-slate-600">
                        <li><Link href="#" className="hover:text-blue-600">Privacy Policy</Link></li>
                        <li><Link href="#" className="hover:text-blue-600">Terms of Service</Link></li>
                        <li><Link href="#" className="hover:text-blue-600">Security</Link></li>
                        <li><Link href="#" className="hover:text-blue-600">GDPR</Link></li>
                    </ul>
                </div>
            </div>
            <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-100 text-center text-sm text-slate-400">
                © {new Date().getFullYear()} SmartDoc AI. All rights reserved.
            </div>
        </footer>
    );
}
