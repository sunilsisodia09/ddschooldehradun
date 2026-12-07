import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const required = ["parentName", "phone", "studentName", "classApplying"];
    for (const field of required) {
      if (typeof body[field] !== "string" || !body[field].trim()) {
        return NextResponse.json({ error: `Please provide ${field}.` }, { status: 400 });
      }
    }
    // Demo endpoint: connect an email service or database here to persist enquiries.
    console.info("New school enquiry received", {
      parentName: body.parentName, phone: body.phone, studentName: body.studentName,
      classApplying: body.classApplying, email: body.email ?? ""
    });
    return NextResponse.json({ success: true, message: "Enquiry received." });
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
}
