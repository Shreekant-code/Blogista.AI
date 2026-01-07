import cloudinary from "@/lib/cloudinary";
import { NextResponse } from "next/server";

export async function POST(request) {
  const formData = await request.formData();
  const files = formData.getAll("files");

  if (!files.length) {
    return NextResponse.json(
      { message: "No files provided" },
      { status: 400 }
    );
  }

  const uploads = files.map(async (file) => {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    return new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          folder: "blogs",
          resource_type: "image",
          quality: "auto",
          fetch_format: "auto",
        },
        (err, res) => {
          if (err) reject(err);
          resolve({
            url: res.secure_url,
            publicId: res.public_id,
          });
        }
      ).end(buffer);
    });
  });

  const results = await Promise.all(uploads);

  return NextResponse.json({ images: results });
}
