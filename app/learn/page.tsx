import Link from "next/link";
import { MoveRight, Zap } from "lucide-react";

export default function LearnPage() {
    const visuals = [
        { title: "Sliding Window", href: "/learn/sliding-window", desc: "Understand fixed and dynamic windows.", active: true },
        { title: "Binary Search", href: "#", desc: "Visualize search space reduction.", active: false },
        { title: "Two Pointers", href: "#", desc: "Visualize convergence.", active: false },
        { title: "Recursion Tree", href: "#", desc: "Visualize the call stack.", active: false },
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h1 className="text-4xl font-extrabold text-white mb-2 tracking-tight font-[family-name:var(--font-outfit)]">Visual Intuition</h1>
                <p className="text-muted-foreground text-lg">Interactive mental models for complex patterns.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visuals.map((v) => (
                    <Link
                        key={v.title}
                        href={v.href}
                        className={`glass-panel p-8 rounded-3xl group transition-all duration-300 relative overflow-hidden ${!v.active && "opacity-50 grayscale cursor-not-allowed hover:border-transparent"}`}
                    >
                        {v.active && (
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-[60px] rounded-full group-hover:bg-blue-500/30 transition-colors" />
                        )}

                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-300">
                                <Zap size={24} className={v.active ? "fill-white" : "text-gray-500"} />
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-2">{v.title}</h3>
                            <p className="text-gray-400 mb-8 leading-relaxed">{v.desc}</p>

                            {v.active ? (
                                <div className="flex items-center text-white font-bold text-sm tracking-wide uppercase group-hover:translate-x-2 transition-transform">
                                    Start Simulation <MoveRight size={16} className="ml-2" />
                                </div>
                            ) : (
                                <div className="text-sm font-medium text-gray-600 uppercase tracking-widest">Coming Soon</div>
                            )}
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
