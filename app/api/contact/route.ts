import { NextResponse } from "next/server";
import { writeClient } from "@/lib/sanity-write";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    await writeClient.create({
      _type: "enquiry",

      name: data.name,
      email: data.email,
      phone: data.phone,
      area: data.area,
      message: data.message,

      submittedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}