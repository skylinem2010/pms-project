import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message: "Guest profile API is ready.",
    supported: ["crm", "document", "stay-history"],
  });
}
