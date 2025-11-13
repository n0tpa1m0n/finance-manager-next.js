"use client";

import { SessionProvider, useSession } from "next-auth/react";
import Navbar from "@/components/dashboard/Navbar";

function NavbarWithAuth() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return null;
  }

  return <Navbar />;
}

export function AuthWrapper({ children }) {
  const { status } = useSession();

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  return children;
}

export default function SessionProviderWrapper({ children, session }) {
  return (
    <SessionProvider session={session}>
      <NavbarWithAuth />
      <AuthWrapper>{children}</AuthWrapper>
    </SessionProvider>
  );
}
