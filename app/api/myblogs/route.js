import { NextResponse } from "next/server";
import connectDB from "@/lib/Database/db_connect";
import Blog from "@/lib/Schema/postblogschema";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/authOption";

export async function GET(request) {
  try {
    await connectDB();

    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }
 
    const myBlogs = await Blog.find({
      createdBy: session.user.id,
    })
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      message: "My blogs fetched successfully",
      data: myBlogs,
    });

  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch blogs" },
      { status: 500 }
    );
  }
}




