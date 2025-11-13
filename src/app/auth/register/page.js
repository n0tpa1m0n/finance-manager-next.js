import AuthForm from "@/components/auth/AuthForm";

export const metadata = {
  title: "Регистрация - Finance Control",
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4 sm:p-6 transition-colors">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200/30 dark:border-gray-700/30 transition-colors">
        <div className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent mb-2">
            Создать аккаунт
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
            Управляйте своими финансами эффективно
          </p>
        </div>
        <AuthForm isRegister />
      </div>
    </div>
  );
}
