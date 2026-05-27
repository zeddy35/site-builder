"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { SectionContent } from "@/lib/types";

const schema = z.object({
  name: z.string().min(2, "Ad en az 2 karakter olmalıdır"),
  email: z.string().email("Lütfen geçerli bir e-posta girin"),
  message: z.string().min(10, "Mesaj en az 10 karakter olmalıdır"),
});

type FormValues = z.infer<typeof schema>;

interface Props {
  content: SectionContent;
}

export default function ContactForm({ content }: Props) {
  const heading = (content.heading as string) || "";
  const subheading = (content.subheading as string) || "";

  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormValues) {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="w-full py-20 px-6 bg-slate-50">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">{heading}</h2>
          {subheading && (
            <p className="mt-4 text-base text-slate-500 leading-relaxed">{subheading}</p>
          )}
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Ad</label>
              <input
                {...register("name")}
                type="text"
                placeholder="Adınız"
                className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-red-500">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">E-posta</label>
              <input
                {...register("email")}
                type="email"
                placeholder="siz@ornek.com"
                className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Mesaj</label>
              <textarea
                {...register("message")}
                rows={5}
                placeholder="Size nasıl yardımcı olabiliriz?"
                className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition resize-none"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-500">{errors.message.message}</p>
              )}
            </div>

            {/* Status messages */}
            {status === "success" && (
              <p className="text-sm text-emerald-600 font-medium">
                Mesaj gönderildi! Yakında size geri döneceğiz.
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-500">
                Bir hata oluştu. Lütfen tekrar deneyin.
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg py-3 text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Gönderiliyor…" : "Mesaj gönder"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
