import { NextResponse } from "next/server";
import { z } from "zod";
import { addCredential, listCredentials } from "@/lib/store";

const schema = z.object({
  platform: z.enum(["facebook", "instagram", "pinterest", "youtube", "meta", "amazon", "flipkart", "meesho"]),
  token: z.string().min(4),
  meta: z.record(z.string()).optional()
});

export async function GET() {
  return NextResponse.json({ credentials: listCredentials() });
}

export async function POST(request: Request) {
  try {
    const data = schema.parse(await request.json());
    const saved = addCredential(data);
    return NextResponse.json(saved);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.flatten() }, { status: 400 });
    }
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
