import { api } from "@/util/contact-data.json";
import { connectDB } from '@/lib/mongodb';
import ContactMessage from '@/models/ContactMessage';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const { name, email, subject, message } = await request.json();

    // Validate inputs
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: api.required },
        { status: 400 }
      );
    }

    // Create new message
    const contactMessage = new ContactMessage({
      name,
      email,
      subject,
      message,
    });

    await contactMessage.save();

    return NextResponse.json(
      { success: true, message: api.sent },
      { status: 201 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: api.failed },
      { status: 500 }
    );
  }
}
