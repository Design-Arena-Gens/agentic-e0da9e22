import { NextResponse } from "next/server";
import { z } from "zod";
import { listProfiles, upsertProfile } from "@/lib/store";

const schema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  defaultTags: z.array(z.string().min(1)),
  affiliateLinks: z.record(z.string()).optional().default({}),
  preferredPlatforms: z.array(z.enum(["facebook", "instagram", "pinterest", "youtube"])),
  defaultBudgetInr: z.number().min(0).optional()
});

export async function GET() {
  return NextResponse.json({ profiles: listProfiles() });
}

export async function POST(request: Request) {
  try {
    const data = schema.parse(await request.json());
    const profile = upsertProfile(data);
    return NextResponse.json(profile);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.flatten() }, { status: 400 });
    }
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
