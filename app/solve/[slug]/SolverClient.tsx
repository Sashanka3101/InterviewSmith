'use client';

import { useState } from 'react';
import { CheckCircle, Circle, BookOpen, ExternalLink, Youtube, Save } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

export function SolverClient({ question }:
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    { question: any }) {
    const router = useRouter();
    const [isSolved, setIsSolved] = useState(question.isSolved);
    const [notes, setNotes] = useState(question.notes || "");
    const [isSaving, setIsSaving] = useState(false);

    // Auto-save notes on blur or explicitly
    const saveNotes = async () => {
        setIsSaving(true);
        try {
            await fetch('/api/submit', { // Reuse submit endpoint or create new 'update-question'
                method: 'POST',
                body: JSON.stringify({ questionId: question.id, notes, isSolved })
            });
        } catch (e) {
            console.error("Failed to save", e);
        } finally {
            setIsSaving(false);
        }
    };

    const toggleSolved = async () => {
        const newState = !isSolved;
        setIsSolved(newState);
        // Persist immediate
        await fetch('/api/submit', {
            method: 'POST',
            body: JSON.stringify({ questionId: question.id, notes, isSolved: newState })
        });
        router.refresh();
    };

    return (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-6rem)] gap-4 lg:gap-6 animate-fade-in p-2">

            {/* Left Panel: Problem Context & Links */}
            <div className="w-full lg:w-1/2 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
                <div className="glass-panel p-8 rounded-2xl relative overflow-hidden flex-1 flex flex-col justify-center items-center text-center space-y-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-transparent pointer-events-none" />

                    <div className="z-10 space-y-2">
                        <span className={cn(
                            "px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider",
                            question.difficulty === "Easy" ? "bg-green-100 text-green-700 border border-green-200" :
                                question.difficulty === "Medium" ? "bg-yellow-100 text-yellow-700 border border-yellow-200" :
                                    "bg-red-100 text-red-700 border border-red-200"
                        )}>
                            {question.difficulty}
                        </span>
                        <h1 className="text-4xl font-extrabold text-foreground tracking-tight font-[family-name:var(--font-outfit)] mt-4">
                            {question.title}
                        </h1>
                        <p className="text-muted-foreground max-w-md mx-auto">
                            Master this problem on LeetCode to build your streak.
                        </p>
                    </div>

                    <div className="z-10 flex flex-col gap-4 w-full max-w-xs">
                        {question.leetcodeUrl ? (
                            <a
                                href={question.leetcodeUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center justify-center w-full py-4 bg-zinc-900 text-white font-bold rounded-xl hover:scale-105 transition-transform shadow-lg gap-3"
                            >
                                <ExternalLink size={20} /> Solve on LeetCode
                            </a>
                        ) : (
                            <div className="text-red-400">No LeetCode Link Available</div>
                        )}

                        <button
                            onClick={toggleSolved}
                            className={cn(
                                "flex items-center justify-center w-full py-4 rounded-xl font-bold border transition-all duration-300 gap-3",
                                isSolved
                                    ? "bg-green-100 text-green-700 border-green-200 hover:bg-green-200"
                                    : "bg-zinc-100 text-muted-foreground border-zinc-200 hover:bg-zinc-200 hover:text-foreground"
                            )}
                        >
                            {isSolved ? <CheckCircle size={20} /> : <Circle size={20} />}
                            {isSolved ? "Marked as Solved" : "Mark as Solved"}
                        </button>
                    </div>
                </div>

                {/* Theory Section (Brief) */}
                <div className="glass-panel p-6 rounded-2xl border border-transparent shadow-sm">
                    <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                        <BookOpen size={18} className="text-blue-600" /> Pattern Intuition
                    </h3>
                    {(question.youtubeUrl || question.pattern?.youtubeUrl) && (
                        <a
                            href={question.youtubeUrl || question.pattern?.youtubeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mb-4 flex items-center gap-2 text-sm text-red-400 hover:text-red-300 bg-red-500/10 p-2 rounded-lg border border-red-500/20 w-fit"
                        >
                            <Youtube size={16} />
                            {question.youtubeUrl ? "Watch Problem Solution" : "Watch Pattern Theory"}
                        </a>
                    )}
                    <p className="text-gray-300 italic border-l-2 border-blue-500 pl-4 bg-blue-500/5 py-2 rounded-r-lg">
                        {question.pattern?.theory || question.description}
                    </p>
                </div>
            </div>

            {/* Right Panel: Notes & Complexity */}
            <div className="w-full lg:w-1/2 flex flex-col gap-4">
                <div className="glass-panel p-1 rounded-2xl flex-1 flex flex-col relative overflow-hidden border-zinc-200 border shadow-sm">
                    <div className="bg-zinc-50 p-3 border-b border-zinc-200 flex justify-between items-center px-6">
                        <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                            <Save size={14} /> Personal Notes
                        </span>
                        {isSaving && <span className="text-xs text-blue-600 animate-pulse">Saving...</span>}
                    </div>
                    <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        onBlur={saveNotes}
                        placeholder="Write your intuition, edge cases, and approach here. (Auto-saves)"
                        className="flex-1 bg-transparent p-6 text-foreground placeholder:text-muted-foreground focus:outline-none resize-none font-mono text-sm leading-relaxed"
                    />
                </div>

                {/* Complexity Cards */}
                <div className="grid grid-cols-2 gap-4 h-32">
                    <div className="glass-panel p-4 rounded-xl flex flex-col justify-center items-center border border-transparent shadow-sm">
                        <span className="text-muted-foreground text-xs uppercase font-bold mb-1">Time Complexity</span>
                        <span className="text-2xl font-mono font-bold text-foreground">{question.optimalTimeComplexity}</span>
                    </div>
                    <div className="glass-panel p-4 rounded-xl flex flex-col justify-center items-center border border-transparent shadow-sm">
                        <span className="text-muted-foreground text-xs uppercase font-bold mb-1">Space Complexity</span>
                        <span className="text-2xl font-mono font-bold text-blue-600">{question.optimalSpaceComplexity}</span>
                    </div>
                </div>
            </div>
        </div >
    );
}
