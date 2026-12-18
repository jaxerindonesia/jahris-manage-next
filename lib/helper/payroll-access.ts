import type { SessionUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/permission";

/**
 * Cakupan baca payroll.
 * - Admin/HR dengan izin payroll: semua payroll tenant (`ownerId` null).
 * - Karyawan, atau role tanpa izin payroll: hanya slip miliknya sendiri,
 *   sehingga slip gaji bisa dilihat dari aplikasi mobile tanpa membuka
 *   data gaji karyawan lain.
 */
export function resolvePayrollReadScope(
  user: SessionUser,
  action: "get-all" | "get-by-id",
): { ownerId: string | null } {
  const normalizedRole = user.roleName.toLowerCase().replace(/\s/g, "");
  const isEmployee = normalizedRole === "karyawan";
  if (!isEmployee && hasPermission(user, "payrolls", action)) {
    return { ownerId: null };
  }
  return { ownerId: user.id };
}
