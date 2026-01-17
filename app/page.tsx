import { generateDailyTasks, updateTopicMastery } from "@/lib/algorithms";
import { db } from "@/lib/db";
import Link from "next/link";
import { CheckCircle, Play, Flame, Trophy, Activity, ArrowRight, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export const dynamic = 'force-dynamic';

export default async function Dashboard() {
  const tasks = await generateDailyTasks();
  // Get logged in user from cookie
  const { cookies } = await import("next/headers");
  const session = (await cookies()).get("auth_session");
  const userId = session?.value;

  const userSettings = await db.userSettings.findUnique({
    where: { id: userId }
  }) || await db.userSettings.findFirst() || await db.userSettings.create({ data: {} });

  const solvedCount = await db.question.count({ where: { isSolved: true } });
  const totalCount = await db.question.count();
  const progressPercent = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Welcome Section */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-extrabold text-foreground tracking-tight mb-2 font-[family-name:var(--font-outfit)]">
            Good evening, <span className="text-gradient">{userSettings.name}</span>
          </h1>
          <p className="text-muted-foreground text-lg">Your path to FAANG mastery continues today.</p>
        </div>
        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-zinc-200 shadow-sm">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm font-medium text-green-600">System Online</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Trophy size={100} />
          </div>
          <div className="relative z-10">
            <h3 className="text-muted-foreground text-sm font-medium uppercase tracking-wider mb-2">Readiness Score</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-foreground tracking-tighter">{userSettings.interviewReadiness}%</span>
              <span className="text-sm text-green-600 font-medium">+2% this week</span>
            </div>
            <div className="mt-4 w-full bg-zinc-100 h-1.5 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 w-[65%]" />
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Activity size={100} />
          </div>
          <div className="relative z-10">
            <h3 className="text-muted-foreground text-sm font-medium uppercase tracking-wider mb-2">Curriculum Progress</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-foreground tracking-tighter">{progressPercent}%</span>
              <span className="text-sm text-muted-foreground">Completed</span>
            </div>
            <div className="mt-4 flex gap-1 h-1.5">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={cn("flex-1 rounded-full", i < (progressPercent / 10) ? "bg-primary" : "bg-zinc-200")}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group border-orange-500/20">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity text-orange-500">
            <Flame size={100} />
          </div>
          <div className="relative z-10">
            <h3 className="text-orange-600/80 text-sm font-medium uppercase tracking-wider mb-2">Current Streak</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-foreground tracking-tighter">{userSettings.streak}</span>
              <span className="text-sm text-orange-600">Days Fire</span>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Keep solving to maintain the momentum.</p>
          </div>
        </div>
      </div>

      {/* Daily Plan */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
            <Zap className="text-yellow-500 fill-yellow-500" size={24} />
            Today's Protocol
          </h2>
          <span className="text-sm text-muted-foreground bg-white px-3 py-1 rounded-full border border-zinc-200 shadow-sm">
            Est. Time: 1h 45m
          </span>
        </div>

        <div className="grid gap-4">
          {tasks.map((task, index) => (
            <div
              key={task.id + index}
              className="glass-panel p-1 rounded-2xl group transition-all duration-300 hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]"
            >
              <div className="bg-white border border-zinc-100 shadow-sm p-5 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg border shadow-inner",
                    task.type === "THEORY" ? "bg-purple-500/10 border-purple-200 text-purple-600" :
                      task.type === "REVISION" ? "bg-yellow-500/10 border-yellow-200 text-yellow-600" :
                        "bg-blue-500/10 border-blue-200 text-blue-600"
                  )}>
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-foreground group-hover:text-blue-500 transition-colors">
                      {task.title}
                    </h4>
                    <div className="flex gap-3 text-xs mt-1.5 font-medium">
                      <span className={cn(
                        "uppercase tracking-wider",
                        task.type === "THEORY" ? "text-purple-500" :
                          task.type === "REVISION" ? "text-yellow-500" :
                            "text-blue-500"
                      )}>
                        {task.type}
                      </span>
                      <span className="text-gray-600">|</span>
                      <span className="text-gray-400">{task.reason}</span>
                    </div>
                  </div>
                </div>

                {task.link.startsWith('http') ? (
                  <a
                    href={task.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-6 py-3 rounded-lg bg-zinc-900 text-white font-bold text-sm tracking-wide hover:scale-105 transition-transform"
                  >
                    Watch <Play size={16} fill="currentColor" />
                  </a>
                ) : (
                  <Link
                    href={task.link}
                    className="flex items-center gap-2 px-6 py-3 rounded-lg bg-zinc-900 text-white font-bold text-sm tracking-wide hover:scale-105 transition-transform"
                  >
                    {task.status === "DONE" ? "Review" : "Start"} <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            </div>
          ))}

          {tasks.length === 0 && (
            <div className="text-center py-12 text-gray-500 glass-panel rounded-2xl">
              No tasks generated. Be sure to seed the curriculum!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
