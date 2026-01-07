export const runtime = "nodejs";


import User from "../../../lib/Schema/userschema";
import connectDB from "../../../lib/Database/db_connect";

import bcrypt from "bcryptjs";


export async function POST(request) {
  try {
    await connectDB();

    const { name, email, password, role } = await request.json();

    if (!name || !email || !password) {
      return new Response(
        JSON.stringify({ message: "All fields are required" }),
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase();

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return new Response(
        JSON.stringify({ message: "User already exists" }),
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const safeRole = role === "admin" ? "admin" : "user";

    const user = new User({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      role: safeRole,
    });

    await user.save();

    return new Response(
      JSON.stringify({ message: "User registered successfully" }),
      { status: 201 }
    );
  } catch (error) {
    console.error("REGISTER API ERROR:", error);

    return new Response(
      JSON.stringify({ message: "Internal Server Error" }),
      { status: 500 }
    );
  }
}
