import { api } from "@/util/admin-data.json";
import { connectDB } from '@/lib/mongodb';
import ContactMessage from '@/models/ContactMessage';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/adminAuth';

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    // Check if user is authenticated
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: api.unauthorized }, { status: 401 });
    }

    await connectDB();

    const { id } = await context.params;

    if (!id) {
      return NextResponse.json(
        { error: api.missingId },
        { status: 400 }
      );
    }

    const result = await ContactMessage.findByIdAndDelete(id);

    if (!result) {
      return NextResponse.json(
        { error: api.notFound },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: api.deleted },
      { status: 200 }
    );
  } catch (error) {
    console.error('Delete message error:', error);
    return NextResponse.json(
      { error: api.deleteFailed },
      { status: 500 }
    );
  }
}
