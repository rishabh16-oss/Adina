"use server";

import { loginUser, logoutUser } from "@/lib/auth";
import { loginSchema } from "@/lib/validations";
import { redirect } from "next/navigation";

export async function loginAction(formData: unknown) {
  try {
    const parsed = loginSchema.parse(formData);
    const result = await loginUser(parsed.email, parsed.password);

    if (!result.success) {
      return { success: false, error: result.error || "Invalid credentials" };
    }

    return { success: true };
  } catch (err: any) {
    return {
      success: false,
      error: err?.errors?.[0]?.message || err?.message || "Login failed",
    };
  }
}

export async function logoutAction() {
  await logoutUser();
  redirect("/admin/login");
}
