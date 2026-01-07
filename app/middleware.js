import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req) {
  const token = await getToken({
    req,
    secret: process.env.AUTH_SECRET,
  });

  const { pathname } = req.nextUrl;

  if (!token) {
    return NextResponse.redirect(new URL("/AdminLogin", req.url));
  }

  
  if (pathname.startsWith("/Admindashboard") && token.role !== "admin") {
    return NextResponse.redirect(new URL("/unauthorized", req.url));
  }

 
  if (pathname.startsWith("/Userdashboard") && token.role !== "user") {
    return NextResponse.redirect(new URL("/unauthorized", req.url));
  }


  return NextResponse.next();
}


export const config = {
  matcher: ["/Admindashboard/:path*", "/Userdashboard/:path*"],
};
