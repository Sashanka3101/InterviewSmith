import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST() {
    try {
        // CLEAR DB FIRST
        await db.attempt.deleteMany({});
        await db.question.deleteMany({});
        await db.pattern.deleteMany({});
        await db.topic.deleteMany({});
        await db.phase.deleteMany({});

        // Import Data dynamically (to avoid build time issues if file changes)
        const { CURRICULUM_DATA } = await import("@/lib/curriculumData");

        // Seed Loops
        for (const phaseData of CURRICULUM_DATA) {
            await db.phase.create({
                data: {
                    name: phaseData.name,
                    order: phaseData.order,
                    topics: {
                        create: phaseData.topics.map(topic => ({
                            name: topic.name,
                            order: topic.order,
                            description: topic.description,
                            masteryScore: topic.masteryScore,
                            patterns: {
                                create: topic.patterns.map(pattern => ({
                                    name: pattern.name,
                                    intuition: pattern.intuition,
                                    theory: pattern.theory,
                                    youtubeUrl: pattern.youtubeUrl,
                                    questions: {
                                        create: pattern.questions.map(q => ({
                                            title: q.title,
                                            slug: q.slug,
                                            difficulty: q.difficulty,
                                            leetcodeUrl: q.leetcodeUrl,
                                            description: q.description,
                                            examples: q.examples,
                                            constraints: q.constraints,
                                            timeLimit: q.timeLimit,
                                            optimalTimeComplexity: q.optimalTimeComplexity,
                                            optimalSpaceComplexity: q.optimalSpaceComplexity,
                                            youtubeUrl: (q as any).youtubeUrl // Cast to any until type definition is updated globally
                                        }))
                                    }
                                }))
                            }
                        }))
                    }
                }
            });
        }


        // 3. Seed/Update Default User
        const user = await db.userSettings.upsert({
            where: { username: "sashanka" },
            update: {
                name: "Sashanka",
                password: "1234",
                role: "ADMIN",
                interviewReadiness: 0
            },
            create: {
                username: "sashanka",
                name: "Sashanka",
                password: "1234",
                role: "ADMIN",
                interviewReadiness: 0
            }
        });

        return NextResponse.json({ message: "Seeded Complete Curriculum & Admin User", user: user.username });
    } catch (error) {
        return NextResponse.json({ error: String(error) }, { status: 500 });
    }
}
