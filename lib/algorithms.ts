import { db } from "@/lib/db";
import { Prisma } from "@prisma/client";

// -----------------------------------------------------------------------------
// TYPES
// -----------------------------------------------------------------------------

export type TaskType = "THEORY" | "PROBLEM" | "REVISION";

export interface TaskItem {
    id: string; // questionId or patternId/topicId
    type: TaskType;
    title: string;
    status: "TODO" | "DONE";
    reason: string; // "New Learning", "Weakness", "Review"
    link: string;
}

// -----------------------------------------------------------------------------
// MASTERY CALCULATION
// -----------------------------------------------------------------------------

/**
 * Recalculates mastery for a specific Topic based on attempts.
 * Updates the Topic record in DB.
 */
export async function updateTopicMastery(topicId: string) {
    const topic = await db.topic.findUnique({
        where: { id: topicId },
        include: { patterns: { include: { questions: { include: { attempts: true } } } } }
    });

    if (!topic) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const allQuestions = topic.patterns.flatMap((p: any) => p.questions);
    if (allQuestions.length === 0) return;

    let totalWeight = 0;
    let earnedScore = 0;

    for (const q of allQuestions) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const bestAttempt = q.attempts.reduce((max: number, curr: any) =>
            curr.totalScore > max ? curr.totalScore : max, 0);

        // Weighting: Hard=3, Medium=2, Easy=1
        let weight = 1;
        if (q.difficulty === "Medium") weight = 2;
        if (q.difficulty === "Hard") weight = 3;

        totalWeight += weight * 100; // max score is 100
        earnedScore += weight * bestAttempt;
    }

    const masteryPercentage = totalWeight > 0 ? Math.round((earnedScore / totalWeight) * 100) : 0;
    const isMastered = masteryPercentage >= 90; // High bar for "Mastery"

    await db.topic.update({
        where: { id: topicId },
        data: {
            masteryScore: masteryPercentage,
            isMastered: isMastered
        }
    });

    return masteryPercentage;
}

// -----------------------------------------------------------------------------
// DAILY TASK GENERATOR
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// DAILY TASK GENERATOR
// -----------------------------------------------------------------------------

/**
 * Generates or retrieves the daily plan for the user.
 * logic: "Allocate 1 topic and subtopic and their questions worth of data"
 */
export async function generateDailyTasks(): Promise<TaskItem[]> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // DEV: Force clear today's plan to allow immediate regeneration during testing
    await db.dailyPlan.deleteMany({
        where: { date: today }
    });

    const newTasks: TaskItem[] = [];

    // 1. Core Logic: Find the "Next Up" Pattern
    // Find first Topic not fully mastered
    const activeTopic = await db.topic.findFirst({
        where: { isMastered: false },
        orderBy: { order: 'asc' },
        include: {
            patterns: {
                orderBy: { id: 'asc' }, // Ensure consistent order
                include: {
                    questions: {
                        orderBy: { id: 'asc' } // Questions in order
                    }
                }
            }
        }
    });

    if (activeTopic) {
        // Find the first pattern that has unsolved questions
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const targetPattern = activeTopic.patterns.find((p: any) =>
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            p.questions.some((q: any) => !q.isSolved)
        );

        if (targetPattern) {
            // Task 1: Theory (Video)
            if (targetPattern.youtubeUrl) {
                newTasks.push({
                    id: `theory-${targetPattern.id}`,
                    type: "THEORY",
                    title: `Theory: ${targetPattern.name}`,
                    status: "TODO",
                    reason: `${activeTopic.name} Foundation`,
                    link: targetPattern.youtubeUrl // External Link
                });
            } else {
                newTasks.push({
                    id: `theory-${targetPattern.id}`,
                    type: "THEORY",
                    title: `Read: ${targetPattern.name}`,
                    status: "TODO",
                    reason: `${activeTopic.name} Concept`,
                    link: `/curriculum` // Fallback
                });
            }

            // Task 2+: All Questions for this pattern
            const questions = targetPattern.questions; // Filter if needed, but user said "questions worth of data"

            for (const q of questions) {
                newTasks.push({
                    id: q.id,
                    type: "PROBLEM",
                    title: q.title,
                    status: q.isSolved ? "DONE" : "TODO",
                    reason: q.difficulty,
                    link: `/solve/${q.slug}`
                });
            }
        }
    }

    // Fallback: If everything is mastered or no questions found
    if (newTasks.length === 0) {
        return [];
    }

    // 3. Save Plan
    await db.dailyPlan.create({
        data: {
            date: today,
            tasksJson: JSON.stringify(newTasks)
        }
    });

    return newTasks;
}
