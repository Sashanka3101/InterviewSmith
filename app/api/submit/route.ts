import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { updateTopicMastery } from '@/lib/algorithms';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { questionId, notes, isSolved } = body;

        // Simple Update Mode (Notes / Toggle)
        // Update Question directly
        await db.question.update({
            where: { id: questionId },
            data: {
                isSolved: isSolved,
                notes: notes,
                lastAttemptAt: new Date()
            }
        });

        // Optionally update mastery if marking as solved (simplified logic)
        if (isSolved) {
            const question = await db.question.findUnique({ where: { id: questionId } });
            if (question) {
                const pattern = await db.pattern.findUnique({
                    where: { id: question.patternId },
                    select: { topicId: true }
                });
                if (pattern) {
                    await updateTopicMastery(pattern.topicId);
                }
            }
        }

        return NextResponse.json({ message: "Updated" });
    } catch (error) {
        console.error("Submission error:", error);
        return NextResponse.json({ error: "Failed to submit" }, { status: 500 });
    }
}
