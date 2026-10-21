"use server";

import { revalidatePath } from "next/cache";
import { getSession, requireRole } from "@/lib/auth";
import {
  createUser,
  getAllUsers,
  getUserById,
  updateUserPassword,
  toggleUserStatus,
  deleteUser,
} from "@/services/user.service";
import {
  createUserSchema,
  changePasswordSchema,
  adminResetPasswordSchema,
} from "@/lib/validations";
import bcrypt from "bcryptjs";

export async function createUserAction(formData: unknown) {
  try {
    await requireRole(["SUPER_ADMIN"]);
    const parsed = createUserSchema.parse(formData);

    const newUser = await createUser({
      name: parsed.name,
      email: parsed.email,
      password: parsed.password,
      role: parsed.role,
    });

    revalidatePath("/admin/users");
    return { success: true, user: newUser };
  } catch (err: any) {
    return {
      success: false,
      error: err?.errors?.[0]?.message || err?.message || "Failed to create user",
    };
  }
}

export async function changeMyPasswordAction(formData: unknown) {
  try {
    const session = await getSession();
    if (!session) {
      throw new Error("You must be logged in to change your password.");
    }

    const parsed = changePasswordSchema.parse(formData);
    const user = await getUserById(session.id);
    if (!user) {
      throw new Error("User record not found.");
    }

    const isCurrentValid = await bcrypt.compare(parsed.currentPassword, user.passwordHash);
    if (!isCurrentValid) {
      return { success: false, error: "Incorrect current password." };
    }

    await updateUserPassword(user.id, parsed.newPassword);

    return { success: true };
  } catch (err: any) {
    return {
      success: false,
      error: err?.errors?.[0]?.message || err?.message || "Failed to change password",
    };
  }
}

export async function toggleUserStatusAction(userId: string) {
  try {
    const session = await requireRole(["SUPER_ADMIN"]);
    if (session.id === userId) {
      return { success: false, error: "You cannot deactivate your own active account." };
    }

    const user = await getUserById(userId);
    if (!user) {
      return { success: false, error: "User not found." };
    }

    await toggleUserStatus(userId, !user.isActive);
    revalidatePath("/admin/users");
    return { success: true };
  } catch (err: any) {
    return {
      success: false,
      error: err?.message || "Failed to toggle user status",
    };
  }
}

export async function deleteUserAction(userId: string) {
  try {
    const session = await requireRole(["SUPER_ADMIN"]);
    if (session.id === userId) {
      return { success: false, error: "You cannot delete your own account." };
    }

    await deleteUser(userId);
    revalidatePath("/admin/users");
    return { success: true };
  } catch (err: any) {
    return {
      success: false,
      error: err?.message || "Failed to delete user",
    };
  }
}

export async function adminResetPasswordAction(formData: unknown) {
  try {
    await requireRole(["SUPER_ADMIN"]);
    const parsed = adminResetPasswordSchema.parse(formData);

    await updateUserPassword(parsed.userId, parsed.newPassword);
    revalidatePath("/admin/users");
    return { success: true };
  } catch (err: any) {
    return {
      success: false,
      error: err?.errors?.[0]?.message || err?.message || "Failed to reset password",
    };
  }
}
