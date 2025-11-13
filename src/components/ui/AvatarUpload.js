"use client";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { Loader2 } from "lucide-react";

export default function AvatarUpload() {
  const { data: session, update } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [localAvatar, setLocalAvatar] = useState("");

  useEffect(() => {
    if (session?.user?.image) {
      setLocalAvatar(`${session.user.image}?v=${Date.now()}`);
    }
  }, [session]);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Только JPG/PNG разрешены");
      return;
    }

    const formData = new FormData();
    formData.append("avatar", file);

    try {
      setIsLoading(true);
      setError("");

      const res = await fetch("/api/user/avatar", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Ошибка загрузки");
      }

      setLocalAvatar(`${data.url}?force=${Date.now()}`);

      await update({
        ...session.user,
        image: data.url,
      });

      window.dispatchEvent(
        new CustomEvent("avatarUpdate", {
          detail: { newUrl: data.url },
        })
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative group w-32 h-32">
        <label
          className={`block cursor-pointer ${
            isLoading ? "opacity-50 cursor-wait" : ""
          }`}
        >
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
            disabled={isLoading}
          />

          <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-dashed border-emerald-200 hover:border-emerald-300 transition-all">
            {localAvatar ? (
              <img
                key={localAvatar}
                src={localAvatar}
                alt="Аватар"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/default-avatar.png";
                }}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-emerald-50 text-emerald-600 text-center p-2">
                <span className="text-sm">Перетащите</span>
                <span className="text-xs">или выберите</span>
              </div>
            )}

            {isLoading && (
              <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
              </div>
            )}
          </div>
        </label>
      </div>

      {error && (
        <p className="text-red-500 text-sm max-w-[200px] text-center">
          {error}
        </p>
      )}
    </div>
  );
}
