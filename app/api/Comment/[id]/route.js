import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/authOption";
import connectDB from "@/lib/Database/db_connect";
import Comment from "@/lib/Schema/commentschema";

export async function POST(request, { params }) {
  try {
    await connectDB();

    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { blogId } = params; 
    const { text, replyTo } = await request.json();

    if (!text) {
      return NextResponse.json(
        { message: "Text is required" },
        { status: 400 }
      );
    }

    const comment = await Comment.create({
      text,
      blogId,                   
      userId: session.user.id,     
      replyTo: replyTo || null,
    });

    return NextResponse.json(
      { message: "Comment added successfully", comment },
      { status: 201 }
    );

  } catch (error) {
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}
