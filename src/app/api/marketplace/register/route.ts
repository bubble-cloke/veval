import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { api } from "@/lib/api-client";

const registerBodySchema = z.object({
  registrationToken: z.string().min(1),
  email: z.string().email(),
  name: z.string().min(1).optional(),
  company: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = registerBodySchema.parse(await req.json());

    const result = await api.post("/v1/marketplace/register", body);

    return NextResponse.json(result, { status: 200 });
  } catch (err: any) {
    const errorObj = err as { code?: string; message?: string; fields?: Record<string, string[]>; status?: number; name?: string };
    if (errorObj.name === "ApiError") {
      return NextResponse.json(
        { code: errorObj.code || "INTERNAL", message: errorObj.message || "Registration failed", fields: errorObj.fields },
        { status: errorObj.status || 500 },
      );
    }
    return NextResponse.json(
      { code: "INTERNAL", message: "Registration failed" },
      { status: 500 },
    );
  }
}
