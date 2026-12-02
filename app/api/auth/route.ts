import { NextRequest, NextResponse } from "next/server";

const VALID_EMAIL = process.env.ADMIN_EMAIL || "admin@onedevelopers.pk";
const VALID_PASSWORD = process.env.ADMIN_PASSWORD || "OneDev@2026";
const COOKIE_NAME = "one_admin_session";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };
    const email = (body.email || "").trim().toLowerCase();
    const password = (body.password || "").trim();

    const validPasswords = [VALID_PASSWORD, VALID_PASSWORD.toLowerCase()];
    if (email !== VALID_EMAIL.toLowerCase() || !validPasswords.includes(password)) {
      return NextResponse.json(
        { error: "Invalid email or password. Please check your credentials." },
        { status: 401 }
      );
    }

    const res = NextResponse.json({ ok: true, email: VALID_EMAIL });
    res.cookies.set(COOKIE_NAME, "authenticated", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json(
      { error: "Unable to process sign-in request." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
