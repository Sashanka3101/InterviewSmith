import { db } from "@/lib/db";
import { format, subDays, eachDayOfInterval, isSameDay } from "date-fns";
import { Trophy, Flame, Target, Calendar, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

// Dynamic for fresh history
export const dynamic = 'force-dynamic';

export default async function AnalyticsPage() {
    const attempts = await db.attempt.findMany({
        orderBy: { timestamp: 'desc' },
        include: { question: true },
        take: 100
    });

    const totalSolved = await db.question.count({ where: { isSolved: true } });
    const userSettings = await db.userSettings.findFirst();

    // Heatmap Data (Last 365 Days)
    const today = new Date();
    const oneYearAgo = subDays(today, 365);
    const dates = eachDayOfInterval({ start: oneYearAgo, end: today });

    // Create a map of date strings to attempt counts
    const activityMap = new Map();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    attempts.forEach((a: any) => {
        const dateStr = format(a.timestamp, 'yyyy-MM-dd');
        activityMap.set(dateStr, (activityMap.get(dateStr) || 0) + 1);
    });

    const getIntensity = (count: number) => {
        if (!count) return "bg-zinc-100";
        if (count === 1) return "bg-green-200";
        if (count <= 3) return "bg-green-400";
        return "bg-green-600";
    };

    return (
        <div className="container mx-auto animate-fade-in space-y-10 pb-20">
            <h1 className="text-4xl font-extrabold text-foreground tracking-tight flex items-center gap-3 font-[family-name:var(--font-outfit)]">
                <Target className="text-blue-600" />
                Performance Analytics
            </h1>

            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden border border-transparent shadow-sm">
                    <div className="absolute inset-0 bg-blue-50/50 pointer-events-none" />
                    <span className="text-4xl font-bold text-foreground mb-1">{totalSolved}</span>
                    <span className="text-xs uppercase tracking-widest text-blue-600 font-bold">Total Solved</span>
                </div>
                <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden border border-transparent shadow-sm">
                    <span className="text-4xl font-bold text-foreground mb-1">{userSettings?.streak || 0}</span>
                    <span className="text-xs uppercase tracking-widest text-orange-600 font-bold flex items-center gap-1"><Flame size={12} /> Day Streak</span>
                </div>
                <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden border border-transparent shadow-sm">
                    <span className="text-4xl font-bold text-foreground mb-1">{userSettings?.interviewReadiness || 0}%</span>
                    <span className="text-xs uppercase tracking-widest text-green-600 font-bold">Readiness</span>
                </div>
                <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden border border-transparent shadow-sm">
                    <span className="text-4xl font-bold text-foreground mb-1">Rank S</span>
                    <span className="text-xs uppercase tracking-widest text-purple-600 font-bold">Global Rank</span>
                </div>
            </div>

            {/* Heatmap Section */}
            <div className="glass-panel p-8 rounded-3xl border-zinc-200 border shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <Calendar className="text-muted-foreground" size={20} />
                    <h2 className="text-lg font-bold text-foreground">Coding Activity (Year)</h2>
                </div>
                <div className="flex flex-wrap gap-1 justify-center">
                    {dates.map((date, i) => {
                        const count = activityMap.get(format(date, 'yyyy-MM-dd'));
                        return (
                            <div
                                key={i}
                                title={`${format(date, 'MMM d')}: ${count || 0} attempts`}
                                className={cn(
                                    "w-3 h-3 rounded-[2px] transition-all hover:scale-125 cursor-help",
                                    getIntensity(count)
                                )}
                            />
                        )
                    })}
                </div>
            </div>

            {/* Recent History Table */}
            <div className="glass-panel p-1 rounded-3xl overflow-hidden border border-zinc-200 shadow-sm">
                <div className="bg-zinc-50/50 p-6 border-b border-zinc-200 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                        <TrendingUp size={18} className="text-blue-600" /> Recent Submissions
                    </h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-muted-foreground">
                        <thead className="bg-zinc-50 text-muted-foreground uppercase font-bold text-[10px] tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Problem</th>
                                <th className="px-6 py-4">Result</th>
                                <th className="px-6 py-4">Duration</th>
                                <th className="px-6 py-4">Score</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100">
                            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                            {attempts.map((attempt: any) => (
                                <tr key={attempt.id} className="hover:bg-zinc-50 transition-colors">
                                    <td className="px-6 py-4 font-mono text-xs">{format(attempt.timestamp, "MMM d, HH:mm")}</td>
                                    <td className="px-6 py-4 text-foreground font-bold">{attempt.question.title}</td>
                                    <td className="px-6 py-4">
                                        {attempt.correctness ? (
                                            <span className="bg-green-500/10 text-green-400 px-2 py-1 rounded text-xs font-bold border border-green-500/20">PASS</span>
                                        ) : (
                                            <span className="bg-red-500/10 text-red-500 px-2 py-1 rounded text-xs font-bold border border-red-500/20">FAIL</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 font-mono text-xs text-muted-foreground">{Math.floor(attempt.duration / 60)}m {attempt.duration % 60}s</td>
                                    <td className="px-6 py-4 text-foreground font-mono font-bold text-xs">{attempt.totalScore}</td>
                                </tr>
                            ))}
                            {attempts.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500 font-medium">No attempts yet. Start solving to build your heatmap!</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Awards Shelf */}
            <div className="glass-panel p-8 rounded-3xl border border-zinc-200 shadow-sm">
                <h2 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
                    <Trophy className="text-yellow-500" size={20} /> Trophy Case
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {/* Mock Awards */}
                    <div className="bg-gradient-to-br from-yellow-500/10 to-transparent p-4 rounded-xl border border-yellow-200 flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mb-2 shadow-lg">
                            <Flame className="text-white" />
                        </div>
                        <span className="text-foreground font-bold text-sm">First Blood</span>
                        <span className="text-[10px] text-yellow-600/80 mt-1">First Problem Solved</span>
                    </div>
                    <div className="bg-zinc-100 p-4 rounded-xl border border-zinc-200 flex flex-col items-center text-center opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
                        <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-2">
                            <Target className="text-white" />
                        </div>
                        <span className="text-foreground font-bold text-sm">Consistency</span>
                        <span className="text-[10px] text-muted-foreground mt-1">7 Day Streak</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
