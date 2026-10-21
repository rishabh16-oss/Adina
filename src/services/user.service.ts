import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";
import { Role } from "@/types";

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
  role: Role;
}

export async function getAllUsers() {
  return await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isActive: true,
      lastLoginAt: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getUserById(id: string) {
  return await prisma.user.findUnique({
    where: { id },
  });
}

export async function getUserByEmail(email: string) {
  return await prisma.user.findUnique({
    where: { email: email.toLowerCase().trim() },
  });
}

export async function createUser(data: CreateUserInput) {
  const existing = await getUserByEmail(data.email);
  if (existing) {
    throw new Error("A user with this email address already exists.");
  }

  const passwordHash = await bcrypt.hash(data.password, 12);

  return await prisma.user.create({
    data: {
      name: data.name.trim(),
      email: data.email.toLowerCase().trim(),
      passwordHash,
      role: data.role,
      isActive: true,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isActive: true,
      createdAt: true,
    },
  });
}

export async function updateUserPassword(id: string, newPassword: string) {
  const passwordHash = await bcrypt.hash(newPassword, 12);
  return await prisma.user.update({
    where: { id },
    data: { passwordHash },
  });
}

export async function toggleUserStatus(id: string, isActive: boolean) {
  return await prisma.user.update({
    where: { id },
    data: { isActive },
  });
}

export async function deleteUser(id: string) {
  return await prisma.user.delete({
    where: { id },
  });
}
