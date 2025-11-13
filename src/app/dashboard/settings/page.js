"use client";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "react-hot-toast";
import AvatarUpload from "@/components/ui/AvatarUpload";

const profileSchema = z.object({
  name: z.string().min(2, "Минимум 2 символа"),
  email: z.string().email("Некорректный email"),
  currency: z.string().length(3, "Выберите валюту"),
});

const passwordSchema = z
  .object({
    currentPassword: z.string().min(6, "Минимум 6 символов"),
    newPassword: z.string().min(6, "Минимум 6 символов"),
    confirmPassword: z.string().min(6, "Минимум 6 символов"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });

export default function SettingsPage() {
  const { data: session, update } = useSession();
  const [activeTab, setActiveTab] = useState("profile");
  const [isLoading, setIsLoading] = useState(false);

  const {
    register: profileRegister,
    handleSubmit: handleProfileSubmit,
    formState: { errors: profileErrors },
    reset: resetProfile,
  } = useForm({ resolver: zodResolver(profileSchema) });

  const {
    register: passwordRegister,
    handleSubmit: handlePasswordSubmit,
    formState: { errors: passwordErrors },
    reset: resetPassword,
    setError: setPasswordError,
  } = useForm({ resolver: zodResolver(passwordSchema) });

  useEffect(() => {
    if (session?.user) {
      resetProfile({
        name: session.user.name || "",
        email: session.user.email || "",
        currency: session.user.currency || "RUB",
      });
    }
  }, [session, resetProfile]);

  const handleProfileUpdate = async (formData) => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/user/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Ошибка сервера");
      }

      const updatedUser = await res.json();

      await update({
        ...session.user,
        ...updatedUser,
      });

      await fetch("/api/auth/session?update");
      toast.success("Профиль успешно обновлен!");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordUpdate = async (data) => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/user/password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: data.currentPassword,
          newPassword: data.newPassword,
        }),
      });

      const responseData = await res.json();

      if (!res.ok) {
        if (responseData.error === "Неверный текущий пароль") {
          setPasswordError("currentPassword", {
            type: "manual",
            message: responseData.error,
          });
        }
        throw new Error(responseData.error);
      }

      resetPassword();
      toast.success("Пароль успешно изменен!");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-emerald-600 mb-8">Настройки</h1>

      <div className="flex gap-4 border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab("profile")}
          className={`pb-2 px-4 ${
            activeTab === "profile"
              ? "border-b-2 border-emerald-600 text-emerald-600 font-medium"
              : "text-gray-500 hover:text-emerald-600"
          }`}
        >
          Профиль
        </button>
        <button
          onClick={() => setActiveTab("security")}
          className={`pb-2 px-4 ${
            activeTab === "security"
              ? "border-b-2 border-emerald-600 text-emerald-600 font-medium"
              : "text-gray-500 hover:text-emerald-600"
          }`}
        >
          Безопасность
        </button>
      </div>

      {activeTab === "profile" ? (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200/30">
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-4">Аватар</h2>
            <AvatarUpload />
          </div>

          <form onSubmit={handleProfileSubmit(handleProfileUpdate)}>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Имя</label>
                <input
                  {...profileRegister("name")}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
                  disabled={isLoading}
                />
                {profileErrors.name && (
                  <p className="text-red-500 text-xs mt-1">
                    {profileErrors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  {...profileRegister("email")}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
                  disabled={isLoading}
                />
                {profileErrors.email && (
                  <p className="text-red-500 text-xs mt-1">
                    {profileErrors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Валюта
                </label>
                <select
                  {...profileRegister("currency")}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
                  disabled={isLoading}
                >
                  <option value="RUB">Рубль (RUB)</option>
                  <option value="USD">Доллар (USD)</option>
                  <option value="EUR">Евро (EUR)</option>
                  <option value="BYN">Белорусский рубль (BYN)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 transition-colors"
            >
              {isLoading ? "Сохранение..." : "Сохранить изменения"}
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200/30">
          <form onSubmit={handlePasswordSubmit(handlePasswordUpdate)}>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Текущий пароль
                </label>
                <input
                  type="password"
                  {...passwordRegister("currentPassword")}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
                  disabled={isLoading}
                />
                {passwordErrors.currentPassword && (
                  <p className="text-red-500 text-xs mt-1">
                    {passwordErrors.currentPassword.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Новый пароль
                </label>
                <input
                  type="password"
                  {...passwordRegister("newPassword")}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
                  disabled={isLoading}
                />
                {passwordErrors.newPassword && (
                  <p className="text-red-500 text-xs mt-1">
                    {passwordErrors.newPassword.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Подтвердите пароль
                </label>
                <input
                  type="password"
                  {...passwordRegister("confirmPassword")}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
                  disabled={isLoading}
                />
                {passwordErrors.confirmPassword && (
                  <p className="text-red-500 text-xs mt-1">
                    {passwordErrors.confirmPassword.message}
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 transition-colors"
            >
              {isLoading ? "Сохранение..." : "Изменить пароль"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
