'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { Upload, FileText, LogOut } from 'lucide-react';
import { clearToken } from '@/lib/api';
import TechLinesBg from './TechLinesBg';

const NAV = [
    { label: 'Upload',  href: '/upload',      icon: Upload,   match: ['/upload'] },
    { label: 'Review',  href: '/complaints',  icon: FileText, match: ['/complaints', '/review'] },
];

export default function CoLayout({ children }: { children: React.ReactNode }) {
    const router   = useRouter();
    const pathname = usePathname();
    const active   = (paths: string[]) =>
        paths.some(p => pathname === p || pathname.startsWith(p + '/'));

    return (
        <div className="ai-bg flex flex-col h-screen overflow-hidden">

            {/* Animated tech-lines backdrop — behind page content only */}
            <TechLinesBg />


            {/* ── Top navbar ── */}
            <header className="h-36 bg-white border-b border-slate-200 flex items-center justify-center relative flex-shrink-0 shadow-sm animate-fade-in-down">
                {/* NAB AI PORTAL centered text logo */}
                <div className="flex flex-col items-center">
                    <h1 className="text-5xl font-black tracking-[0.08em] text-[#0d2147]"
                        style={{ fontFamily: "'Georgia', serif" }}>
                        AI Powered NAB Investigation Tool
                    </h1>
                    <p className="text-xl font-medium tracking-[0.15em] text-slate-500 uppercase mt-3">
                        Accountability Powered by AI
                    </p>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">

                {/* ── Sidebar ── */}
                <aside className="w-64 bg-white border-r border-slate-200 flex flex-col flex-shrink-0">
                    <nav className="flex-1 px-3 py-6 space-y-1.5">
                        {NAV.map(({ label, href, icon: Icon, match }, i) => (
                            <Link key={href} href={href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 animate-slide-in stagger-${i + 1} hover:translate-x-0.5
                                    ${active(match)
                                        ? 'bg-[#0d2147] text-white font-semibold shadow-md'
                                        : 'text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200/60'}`}>
                                <Icon className="h-4 w-4 flex-shrink-0" />
                                {label}
                            </Link>
                        ))}
                    </nav>

                    {/* Logout */}
                    <div className="p-4 border-t border-slate-200">
                        <button
                            onClick={() => { clearToken(); router.push('/login'); }}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium
                                       text-red-600 bg-red-50 hover:bg-red-100 border border-red-100 transition-all"
                        >
                            <LogOut className="h-4 w-4 flex-shrink-0" />
                            Logout
                        </button>
                    </div>
                </aside>

                {/* ── Main content ── */}
                <main className="flex-1 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
