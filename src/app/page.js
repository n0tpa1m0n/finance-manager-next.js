import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";
import LandingPage from "@/components/home/LandingPage";
import DashboardPage from "./dashboard/page";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (session) {
    return <DashboardPage />;
  }

  return <LandingPage />;
}
