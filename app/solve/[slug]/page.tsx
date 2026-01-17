import { db } from "@/lib/db";
import { SolverClient } from "./SolverClient";
import { notFound } from "next/navigation";

export default async function SolvePage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;

    const question = await db.question.findUnique({
        where: { slug: resolvedParams.slug },
        include: { pattern: true }
    });

    if (!question) {
        notFound();
    }

    return <SolverClient question={question} />;
}
