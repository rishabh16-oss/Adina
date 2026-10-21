import { requireRole } from "@/lib/auth";
import { getAllUsers } from "@/services/user.service";
import { UserManager } from "@/components/admin/UserManager";

export const metadata = {
  title: "Staff & User Access Control | Adina Solar Admin",
};

export default async function AdminUsersPage() {
  const session = await requireRole(["SUPER_ADMIN"]);
  const users = await getAllUsers();

  return (
    <UserManager
      initialUsers={users}
      currentUserId={session.id}
    />
  );
}
