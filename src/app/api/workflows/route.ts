import { NextResponse } from "next/server";
import { z } from "zod";
import { runAutomation } from "@/lib/agents/pipeline";
import { listRuns } from "@/lib/store";

const payloadSchema = z.object({
  profileId: z.string().min(1),
  marketplaces: z.array(z.enum(["amazon", "flipkart", "meesho"])).min(1),
  minRating: z.number().min(0).max(5).optional(),
  minReviews: z.number().min(0).optional(),
  budgetInr: z.number().min(0).optional(),
  campaignGoal: z.enum(["traffic", "conversions", "video_views"]).optional(),
  note: z.string().max(500).optional()
});

export async function GET() {
  return NextResponse.json({ runs: listRuns() });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = payloadSchema.parse(body);
    const result = await runAutomation(payload);
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.flatten() }, { status: 400 });
    }
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
