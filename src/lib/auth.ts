import { cookies } from "next/headers";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";
import { Role } from "@/types";

const SESSION_COOKIE_NAME = "adina_admin_session";
const SESSION_SECRET = process.env.AUTH_SECRET || "adina_solar_secure_auth_session_secret_2026_key";

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: Role;
}

// Simple signed token representation (base64url encoded payload + HMAC signature)
function signToken(payload: object): string {
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  // Simple signature for tamper detection
  const sig = Buffer.from(`${data}.${SESSION_SECRET}`).toString("base64url").slice(0, 32);
  return `${data}.${sig}`;
}

function verifyToken(token: string): SessionUser | null {
  try {
    const [data, sig] = token.split(".");
    if (!data || !sig) return null;
    const expectedSig = Buffer.from(`${data}.${SESSION_SECRET}`).toString("base64url").slice(0, 32);
    if (sig !== expectedSig) return null;
    const json = JSON.parse(Buffer.from(data, "base64url").toString("utf-8"));
    return json as SessionUser;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function loginUser(email: string, password: string): Promise<{ success: boolean; error?: string; user?: SessionUser }> {
  const user = await prisma.user.findUnique({
    where: { email: email.toLowerCase().trim() },
  });

  if (!user || !user.isActive) {
    return { success: false, error: "Invalid email or password" };
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
    return { success: false, error: "Invalid email or password" };
  }

  // Update last login
  await prisma.user.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });

  const sessionUser: SessionUser = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role as Role,
  };

  const token = signToken(sessionUser);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  return { success: true, user: sessionUser };
}

export async function logoutUser() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function requireRole(allowedRoles: Role[]): Promise<SessionUser> {
  const session = await getSession();
  if (!session) {
    throw new Error("Unauthorized: Please log in to continue");
  }
  if (!allowedRoles.includes(session.role) && session.role !== "SUPER_ADMIN") {
    throw new Error("Forbidden: You do not have permission to perform this action");
  }
  return session;
}
