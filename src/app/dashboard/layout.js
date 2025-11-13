import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import Sidebar from "../../components/dashboard/Sidebar";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export default async function DashboardLayout({ children }) {
  const session = await getServerSession(authOptions);

  if (!session) redirect("/auth/login");

  return (
    <div className="flex flex-col h-screen">
      <nav className="bg-white shadow-sm h-16 flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 h-full">
          <div className="flex items-center justify-between h-full"></div>
        </div>
      </nav>

      <div className="flex flex-1 min-h-0">
        <Sidebar />

        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <div className="mx-auto max-w-7xl space-y-6 h-full">{children}</div>
        </main>
      </div>
    </div>
  );
}
