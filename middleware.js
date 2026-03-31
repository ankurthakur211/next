import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(req) {
  // 1. Get token from header (Format: "Bearer <token>")
  const authHeader = req.headers.get("authorization");
  const token = authHeader?.split(" ")[1]; 

  if (!token) {
    return NextResponse.json({ error: "Unauthorized: No token provided" }, { status: 401 });
  }

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    // 2. Verify token
    await jwtVerify(token, secret);
    return NextResponse.next();
  } catch (err) {
    return NextResponse.json({ error: "Unauthorized: Invalid token" }, { status: 401 });
  }
}

// Only protect specific routes
export const config = {
  matcher: ["/api/users/:path*"],
};