import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    // Server-side validation
    if (!data.name || !data.phone || !data.carModel || !data.date) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Realistic logging
    console.log("-----------------------------------------");
    console.log("NEW BOOKING RECEIVED");
    console.log(`Customer: ${data.name}`);
    console.log(`Phone: ${data.phone}`);
    console.log(`Car: ${data.carModel}`);
    console.log(`Service: ${data.service}`);
    console.log(`Date: ${data.date}`);
    console.log(`Message: ${data.message || "No message"}`);
    console.log("-----------------------------------------");

    // In a real app, this would go to a DB or email service.
    // For this project, we just return success.
    return NextResponse.json({ success: true, message: "Booking confirmed" });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
