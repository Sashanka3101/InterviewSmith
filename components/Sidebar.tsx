'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Home, BookOpen, BarChart2, Flame, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Sidebar() {
    const router = useRouter(); // Import useRouter from next/navigation
    const pathname = usePathname();

    const handleLogout = async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        router.push("/login"); // Redirect to login
        router.refresh();
    };

    const links = [
        { href: '/', label: 'Overview', icon: Home },
        { href: '/curriculum', label: 'Curriculum', icon: BookOpen },
        { href: '/analytics', label: 'Analytics', icon: BarChart2 },
    ];

    return (
        <aside className="w-72 h-screen border-r bg-card/50 backdrop-blur-xl flex flex-col fixed left-0 top-0 z-40">
            <div className="p-8 border-b border-border/50">
                <h1 className="text-2xl font-bold text-gradient tracking-tight">
                    InterviewSmith
                </h1>
                <p className="text-xs text-muted-foreground mt-1 tracking-wider uppercase">FAANG Readiness</p>
            </div>

            <nav className="flex-1 px-4 py-8 space-y-2">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href;

                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group text-sm font-medium",
                                isActive
                                    ? "bg-primary text-primary-foreground shadow-lg shadow-blue-500/20"
                                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                            )}
                        >
                            <Icon size={18} className={cn("transition-colors", isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground")} />
                            <span>{link.label}</span>

                            {isActive && (
                                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-foreground animate-pulse" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-6 border-t border-border/50 bg-zinc-50/50 space-y-4">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-4 px-4 py-3 rounded-xl text-muted-foreground hover:bg-red-500/10 hover:text-red-500 transition-all w-full group"
                >
                    <LogOut size={18} className="group-hover:text-red-500 transition-colors" />
                    <span className="text-sm font-medium">Logout</span>
                </button>

            </div>
        </aside>
    );
}
