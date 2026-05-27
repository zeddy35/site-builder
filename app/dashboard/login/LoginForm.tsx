"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

const schema = z.object({
  username: z.string().min(1, "Kullanıcı adı gereklidir"),
  password: z.string().min(1, "Şifre gereklidir"),
});

type FormValues = z.infer<typeof schema>;

export default function LoginForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormValues) {
    setServerError(null);
    try {
      const result = await signIn("credentials", {
        username: data.username,
        password: data.password,
        redirect: false,
      });
      if (result?.error) {
        setServerError("Geçersiz kullanıcı adı veya şifre.");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch {
      setServerError("Bir hata oluştu. Lütfen tekrar deneyin.");
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      {/* Full-page spinner overlay while signing in */}
      {isSubmitting && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 flex items-center justify-center">
          <div className="w-9 h-9 border-2 border-slate-600 border-t-white rounded-full animate-spin" />
        </div>
      )}

      <div className="w-full max-w-sm">
        {/* Card */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8 shadow-2xl">
          {/* Header */}
          <div className="mb-7">
            <h1 className="text-lg font-semibold text-white">Panel Girişi</h1>
            <p className="text-slate-400 text-sm mt-1">Devam etmek için kimlik bilgilerinizi girin</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Kullanıcı Adı
              </label>
              <input
                {...register("username")}
                type="text"
                autoComplete="username"
                placeholder="admin"
                className="w-full bg-slate-700/60 border border-slate-600 text-white placeholder-slate-500 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-slate-500 transition-all"
              />
              {errors.username && (
                <p className="mt-1.5 text-xs text-red-400">{errors.username.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Şifre
              </label>
              <input
                {...register("password")}
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                className="w-full bg-slate-700/60 border border-slate-600 text-white placeholder-slate-500 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-slate-500 transition-all"
              />
              {errors.password && (
                <p className="mt-1.5 text-xs text-red-400">{errors.password.message}</p>
              )}
            </div>

            {/* Server error */}
            {serverError && (
              <div className="flex items-start gap-2.5 bg-red-950/50 border border-red-800/50 rounded-lg px-3.5 py-3">
                <p className="text-sm text-red-400 leading-snug">{serverError}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-white text-slate-900 font-semibold rounded-lg py-2.5 text-sm hover:bg-slate-100 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-1"
            >
              {isSubmitting ? "Giriş yapılıyor…" : "Giriş Yap"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
