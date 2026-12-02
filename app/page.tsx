import { cookies } from "next/headers";
import { AdminApp } from "@/components/admin/AdminApp";
import { getAuditLog, getEnquiries, getSiteContent } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const cookieStore = await cookies();
  const isAuthenticated =
    cookieStore.get("one_admin_session")?.value === "authenticated";

  const [content, enquiries, logs] = await Promise.all([
    getSiteContent(),
    getEnquiries(),
    getAuditLog(),
  ]);

  return (
    <AdminApp
      initialAuthenticated={isAuthenticated}
      initialContent={content}
      initialEnquiries={enquiries}
      initialLogs={logs}
    />
  );
}
