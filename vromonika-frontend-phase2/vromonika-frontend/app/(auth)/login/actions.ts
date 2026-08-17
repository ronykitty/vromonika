"use server";

import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export type AuthActionState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function sendMagicLink(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const next = String(formData.get("next") || "/home");

  if (!email || !email.includes("@")) {
    return { status: "error", message: "সঠিক একটি ইমেইল ঠিকানা দিন।" };
  }

  const origin = (await headers()).get("origin");
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`,
    },
  });

  if (error) {
    return {
      status: "error",
      message: "লগ ইন লিংক পাঠানো যায়নি। কিছুক্ষণ পর আবার চেষ্টা করুন।",
    };
  }

  return {
    status: "success",
    message: `${email} ঠিকানায় একটি লগ ইন লিংক পাঠানো হয়েছে — ইমেইল চেক করে লিংকে ক্লিক করুন।`,
  };
}
