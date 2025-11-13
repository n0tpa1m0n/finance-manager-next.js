"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ChevronDown, Settings, LogOut } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Navbar() {
  const { data: session } = useSession();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [avatarUrl, setAvatarUrl] = useState("");

  useEffect(() => {
    if (session?.user?.image) {
      setAvatarUrl(`${session.user.image}?ts=${Date.now()}`);
    }
  }, [session]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    try {
      setIsOpen(false);
      await signOut({
        redirect: false,
        callbackUrl: "/",
      });
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-b border-gray-200/30 dark:border-gray-700/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent">
              FinanceControl
            </span>
          </Link>

          <div className="flex items-center gap-3">
            {/* Переключатель темы */}
            <ThemeToggle />

            {session?.user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="flex items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full p-2 transition-colors"
                >
                  <div className="relative h-10 w-10">
                    {session.user.image ? (
                      <img
                        src={avatarUrl || session.user.image}
                        className="rounded-full object-cover w-full h-full border-2 border-emerald-100 dark:border-emerald-900"
                        alt="Аватар"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "/default-avatar.png";
                        }}
                      />
                    ) : (
                      <div className="w-full h-full rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center">
                        <span className="text-emerald-600 dark:text-emerald-300 font-medium">
                          {session.user.name?.charAt(0) ||
                            session.user.email?.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-gray-600 dark:text-gray-300 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-50">
                    <div className="p-2">
                      <div className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400 truncate border-b border-gray-100 dark:border-gray-700">
                        {session.user.name || session.user.email}
                      </div>
                      <Link
                        href="/dashboard/settings"
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        <Settings className="h-4 w-4" />
                        Настройки
                      </Link>
                      <button
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors mt-1"
                      >
                        <LogOut className="h-4 w-4" />
                        Выйти
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="px-6 py-2 border-2 border-emerald-500 text-emerald-600 dark:text-emerald-300 rounded-full 
                  hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors duration-200"
                >
                  Войти
                </Link>
                <Link
                  href="/auth/register"
                  className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-emerald-400 text-white 
                  rounded-full hover:from-emerald-600 hover:to-emerald-500 transition-all 
                  shadow-sm hover:shadow-emerald-200"
                >
                  Начать бесплатно
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
