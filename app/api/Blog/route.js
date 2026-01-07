import { NextResponse } from "next/server";
import connectDB from "@/lib/Database/db_connect";
import Blog from "@/lib/Schema/postblogschema";
import { generateAIBlog } from "@/lib/AI/aigenerated";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/authOption";

export async function POST(request) {
  try {
    await connectDB();

   
    const session = await getServerSession(authOptions);


    if (!session) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const {
      title,
      metaDescription,
      type,
      sections,
      images = [],
      status = "draft",
    } = body;


    if (!title || !type) {
      return NextResponse.json(
        { message: "Title and type are required" },
        { status: 400 }
      );
    }

    if (
      type === "manual" &&
      (!metaDescription ||
        !Array.isArray(sections) ||
        sections.length === 0)
    ) {
      return NextResponse.json(
        { message: "Manual blog requires metaDescription and sections" },
        { status: 400 }
      );
    }

   
    if (type === "manual") {
      const blog = await Blog.create({
        title,
        metaDescription,
        sections,
        images,
        type: "manual",
        status,
        createdBy: session.user.id, 
      });

      return NextResponse.json(
        { message: "Manual blog created", blog },
        { status: 201 }
      );
    }

   
    if (type === "ai") {
      const aiContent = await generateAIBlog(title);

      const blog = await Blog.create({
        title,
        metaDescription: aiContent.metaDescription,
        sections: aiContent.sections,
        images,
        type: "ai",
        status,
        createdBy: session.user.id, 
      });

      return NextResponse.json(
        { message: "AI blog generated", blog },
        { status: 201 }
      );
    }

    return NextResponse.json(
      { message: "Invalid blog type" },
      { status: 400 }
    );

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}



export async function GET(request) {
  try {
    await connectDB();


    const { searchParams } = new URL(request.url);

    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 6;

  
    const skip = (page - 1) * limit;


    const totalBlogs = await Blog.countDocuments({
      status: "published",
    });

 
    const blogs = await Blog.find({ status: "published" })
      .populate("createdBy", "name") 
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

  
    return NextResponse.json({
      success: true,
      message: "Blogs fetched successfully",
      data: blogs,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalBlogs / limit),
        totalBlogs,
        limit,
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch blogs" },
      { status: 500 }
    );
  }
}
