import { NextResponse } from 'next/server';
import { generateDailyTasks } from '@/lib/algorithms';

export async function GET() {
    try {
        const tasks = await generateDailyTasks();
        return NextResponse.json({ tasks });
    } catch (error) {
        console.error("Error generating tasks:", error);
        return NextResponse.json({ error: "Failed to generate tasks" }, { status: 500 });
    }
}
