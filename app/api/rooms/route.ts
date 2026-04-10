import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message: "Room management API is ready.",
    supported: ["availability", "status", "housekeeping", "maintenance"],
  });
}
