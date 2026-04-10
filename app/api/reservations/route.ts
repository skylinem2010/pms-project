import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message: "Reservation API is ready.",
    features: ["search", "book", "calendar", "waitlist"],
  });
}
