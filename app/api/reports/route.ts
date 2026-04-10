import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message: "Reporting API is ready.",
    supported: ["occupancy", "revpar", "daily-flash", "source-of-business"],
  });
}
