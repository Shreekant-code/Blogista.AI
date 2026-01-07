import { authOptions } from "@/lib/auth/authOption";
import connectDB from "@/lib/Database/db_connect";
import Blog from "@/lib/Schema/postblogschema";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";


export async function DELETE(request, { params }) {
  try {
    await connectDB();

    const { id } = params;

    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

   
    const blog = await Blog.findById(id);

    if (!blog) {
      return NextResponse.json(
        { message: "Blog not found" },
        { status: 404 }
      );
    }

   
    if (blog.createdBy.toString() !== session.user.id) {
      return NextResponse.json(
        { message: "Forbidden" },
        { status: 403 }
      );
    }

    await Blog.findByIdAndDelete(id);

    return NextResponse.json(
      { message: "Blog deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}



export async function GET(request, { params }) {
  try {
    await connectDB();

    const { id } = params;

    const blog = await Blog.findById(id)
      .populate("createdBy", "name email");

    if (!blog) {
      return NextResponse.json(
        { success: false, message: "Blog not found" },
        { status: 404 }
      );
    }

  
    return NextResponse.json({
      success: true,
      data: blog,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false, message: "Invalid blog ID or server error" },
      { status: 500 }
    );
  }
}
