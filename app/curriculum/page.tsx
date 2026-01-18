import { db } from "@/lib/db";
import Link from "next/link";
import { CheckCircle, Circle, ArrowUpRight, Layers } from "lucide-react";


export const dynamic = 'force-dynamic';

export default async function CurriculumPage() {
    const curriculum = await db.phase.findMany({
        orderBy: { order: 'asc' },
        include: {
            topics: {
                orderBy: { order: 'asc' },
                include: {
                    patterns: {
                        include: { questions: true }
                    }
                }
            }
        }
    });

    return (
        <div className="space-y-12 animate-fade-in">
            <div className="flex justify-between items-center border-b border-zinc-200 pb-8">
                <div>
                    <h1 className="text-4xl font-extrabold text-foreground tracking-tight font-[family-name:var(--font-outfit)]">Mastery Roadmap</h1>
                    <p className="text-muted-foreground mt-2">Structured path from basics to FAANG readiness.</p>
                </div>
            </div>

            <div className="space-y-16">
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {curriculum.map((phase: any) => (
                    <div key={phase.id} className="relative">
                        <div className="flex items-center gap-6 mb-8">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-blue-500/20">
                                {phase.order}
                            </div>
                            <h2 className="text-3xl font-bold text-foreground">{phase.name}</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ml-4 md:ml-12 border-l-2 border-zinc-200 pl-8 md:pl-12 py-4">
                            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                            {phase.topics.map((topic: any) => (
                                <div key={topic.id} className="glass-panel p-6 rounded-2xl group hover:border-blue-200 hover:bg-white transition-all duration-300 border border-transparent shadow-sm">
                                    <div className="flex justify-between items-start mb-6">
                                        <h3 className="font-bold text-xl text-foreground group-hover:text-blue-600 transition-colors">{topic.name}</h3>
                                        {topic.isMastered && <CheckCircle className="text-green-500" size={24} />}
                                    </div>

                                    <div className="space-y-4 mb-6">
                                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                        {topic.patterns.map((pattern: any) => (
                                            <div key={pattern.id} className="space-y-2">
                                                <div className="flex items-center justify-between">
                                                    <div className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                                                        <Layers size={12} /> {pattern.name}
                                                    </div>
                                                    {pattern.youtubeUrl && (
                                                        <a
                                                            href={pattern.youtubeUrl}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="text-[10px] font-bold text-blue-500 hover:text-blue-400 flex items-center gap-1 bg-blue-500/10 px-2 py-0.5 rounded-full transition-colors"
                                                        >
                                                            Video
                                                        </a>
                                                    )}
                                                </div>
                                                <div className="space-y-1 pl-2 border-l border-zinc-200">
                                                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                                    {pattern.questions.map((q: any) => (
                                                        <Link
                                                            key={q.id}
                                                            href={`/solve/${q.slug}`}
                                                            className="group/q flex items-center justify-between py-1.5 px-3 rounded-lg hover:bg-zinc-100 transition-colors"
                                                        >
                                                            <span className="text-sm text-muted-foreground group-hover/q:text-foreground transition-colors">{q.title}</span>
                                                            {q.isSolved ? (
                                                                <CheckCircle size={14} className="text-green-500" />
                                                            ) : (
                                                                <Circle size={14} className="text-zinc-300 group-hover/q:text-zinc-400" />
                                                            )}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                                        <div className="flex-1 mr-4">
                                            <div className="flex justify-between text-xs text-muted-foreground mb-1.5 font-medium uppercase tracking-wider">
                                                <span>Progress</span>
                                                <span>{topic.masteryScore}%</span>
                                            </div>
                                            <div className="w-full bg-zinc-100 h-1.5 rounded-full overflow-hidden">
                                                <div
                                                    className="bg-primary h-full transition-all duration-1000"
                                                    style={{ width: `${topic.masteryScore}%` }}
                                                />
                                            </div>
                                        </div>
                                        <ArrowUpRight size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
