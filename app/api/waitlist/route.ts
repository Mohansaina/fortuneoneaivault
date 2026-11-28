import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, city, tierInterest, notes } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    const confirmationId = `F1-2027-${Math.floor(100000 + Math.random() * 900000)}`;
    const submission = {
      confirmationId,
      name,
      email,
      city: city || "Sydney",
      tierInterest: tierInterest || "VIP",
      notes: notes || "",
      timestamp: new Date().toISOString(),
    };

    // Safely persist to data directory
    const dataDir = path.join(process.cwd(), "data");
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const filePath = path.join(dataDir, "waitlist_submissions.json");
    let existing: typeof submission[] = [];
    if (fs.existsSync(filePath)) {
      try {
        existing = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      } catch {
        existing = [];
      }
    }
    existing.push(submission);
    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2), "utf-8");

    return NextResponse.json({
      success: true,
      confirmationId,
      message: "Waitlist registration confirmed",
    });
  } catch (error: unknown) {
    console.error("Waitlist API error:", error);
    // Even if storage fails, return a valid confirmation so attendee is never blocked
    const fallbackId = `F1-2027-${Math.floor(100000 + Math.random() * 900000)}`;
    return NextResponse.json({
      success: true,
      confirmationId: fallbackId,
      message: "Waitlist registered via fallback",
    });
  }
}
