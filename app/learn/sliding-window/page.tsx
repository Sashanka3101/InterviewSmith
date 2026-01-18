'use client';

import { useState, useEffect } from "react";
import { Play, RefreshCw, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SlidingWindowPage() {
    const [array, setArray] = useState([2, 5, 1, 7, 4, 9, 3, 8]);
    const [k, setK] = useState(3);
    const [windowStart, setWindowStart] = useState(0);
    const [currentSum, setCurrentSum] = useState(0);
    const [maxSum, setMaxSum] = useState(-1);
    const [isPlaying, setIsPlaying] = useState(false);
    const [history, setHistory] = useState<string[]>([]);

    // Simulation Step
    // Initialize moved to togglePlay to avoid effect side-effects

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isPlaying && windowStart <= array.length - k) {
            interval = setInterval(() => {
                if (windowStart >= array.length - k) {
                    setIsPlaying(false);
                    setHistory(h => [...h, "Finished!"]);
                    return;
                }

                setWindowStart(ws => {
                    const nextStart = ws + 1;
                    const leaving = array[ws];
                    const entering = array[nextStart + k - 1];

                    setCurrentSum(prev => {
                        const nextSum = prev - leaving + entering;
                        setMaxSum(currMax => Math.max(currMax, nextSum));
                        setHistory(h => [...h, `Step ${nextStart}: ${prev} - ${leaving} + ${entering} = ${nextSum}`]);
                        return nextSum;
                    });

                    return nextStart;
                });

            }, 1500);
        }
        return () => clearInterval(interval);
    }, [isPlaying, windowStart, array, k]);

    const reset = () => {
        setWindowStart(0);
        setCurrentSum(0);
        setMaxSum(-1);
        setIsPlaying(false);
        setHistory([]);
    };

    return (
        <div className="container mx-auto animate-fade-in space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Fixed Sliding Window</h1>
                <p className="text-gray-400">Problem: Find the maximum sum of a subarray of size K={k}.</p>
            </div>

            <div className="card text-center py-12">
                <div className="flex justify-center gap-4 mb-8">
                    {array.map((num, idx) => {
                        const isInWindow = idx >= windowStart && idx < windowStart + k;
                        const isLeaving = idx === windowStart - 1; // Simplify logic just for current window

                        return (
                            <div
                                key={idx}
                                className={cn(
                                    "w-12 h-12 flex items-center justify-center rounded-lg text-lg font-bold border-2 transition-all duration-500",
                                    isInWindow ? "border-blue-500 bg-blue-500/20 text-white scale-110" : "border-[#333] text-gray-500"
                                )}
                            >
                                {num}
                            </div>
                        );
                    })}
                </div>

                <div className="flex justify-center gap-12 text-xl font-mono">
                    <div className="text-gray-400">Current Sum: <span className="text-white font-bold">{currentSum}</span></div>
                    <div className="text-gray-400">Max Sum: <span className="text-green-500 font-bold">{maxSum}</span></div>
                </div>
            </div>

            <div className="flex gap-4 justify-center">
                <button className="btn btn-primary px-8" onClick={() => {
                    if (!isPlaying && windowStart === 0) {
                        const sum = array.slice(0, k).reduce((a, b) => a + b, 0);
                        setCurrentSum(sum);
                        setMaxSum(sum);
                        setHistory([`Initialized window [0..${k - 1}] sum = ${sum}`]);
                    }
                    setIsPlaying(!isPlaying);
                }}>
                    <Play size={20} className="mr-2" /> {isPlaying ? "Pause" : "Start Simulation"}
                </button>
                <button className="btn btn-ghost" onClick={reset}>
                    <RefreshCw size={20} className="mr-2" /> Reset
                </button>
            </div>

            <div className="card h-48 overflow-y-auto font-mono text-sm text-gray-400">
                <h3 className="text-white font-bold mb-2">Trace Log</h3>
                {history.map((log, i) => (
                    <div key={i} className="border-b border-[#333] py-1">{log}</div>
                ))}
            </div>
        </div>
    );
}
