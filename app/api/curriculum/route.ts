import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
    try {
        const curriculum = await db.phase.findMany({
            orderBy: { order: 'asc' },
            include: {
                topics: {
                    orderBy: { order: 'asc' },
                    include: {
                        patterns: {
                            include: {
                                questions: {
                                    select: { id: true, title: true, difficulty: true, isSolved: true }
                                }
                            }
                        }
                    }
                }
            }
        });
        return NextResponse.json({ curriculum });
    } catch (error) {
        console.error("Error fetching curriculum:", error);
        return NextResponse.json({ error: "Failed to fetch curriculum" }, { status: 500 });
    }
}
