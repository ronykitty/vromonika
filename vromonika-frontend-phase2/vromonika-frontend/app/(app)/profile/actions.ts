"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type ProfileActionState = {
  status: "idle" | "success" | "error";
  message?: string;
};

const USERNAME_PATTERN = /^[a-z0-9_]{3,20}$/;

export async function updateProfile(
  _prevState: ProfileActionState,
  formData: FormData
): Promise<ProfileActionState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { status: "error", message: "সেশনের মেয়াদ শেষ — আবার লগ ইন করুন।" };
  }

  const username = String(formData.get("username") || "").trim().toLowerCase();
  const displayName = String(formData.get("display_name") || "").trim();
  const bio = String(formData.get("bio") || "").trim();
  const homeDivisionId = String(formData.get("home_division_id") || "").trim();

  if (!USERNAME_PATTERN.test(username)) {
    return {
      status: "error",
      message: "ইউজারনেম শুধু ইংরেজি ছোট হাতের অক্ষর, সংখ্যা ও আন্ডারস্কোর দিয়ে, ৩-২০ অক্ষরের হতে হবে।",
    };
  }

  if (bio.length > 280) {
    return { status: "error", message: "বায়ো সর্বোচ্চ ২৮০ অক্ষর হতে পারবে।" };
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      username,
      display_name: displayName || null,
      bio: bio || null,
      home_division_id: homeDivisionId || null,
    })
    .eq("id", user.id);

  if (error) {
    if (error.code === "23505") {
      return { status: "error", message: "এই ইউজারনেমটি আগে থেকেই ব্যবহৃত হচ্ছে — অন্য একটি চেষ্টা করুন।" };
    }
    return { status: "error", message: "প্রোফাইল সংরক্ষণ করা যায়নি — আবার চেষ্টা করুন।" };
  }

  revalidatePath("/profile");
  return { status: "success", message: "প্রোফাইল সংরক্ষণ করা হয়েছে।" };
}

export async function updateAvatar(path: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { status: "error" as const };

  const {
    data: { publicUrl },
  } = supabase.storage.from("avatars").getPublicUrl(path);

  const { error } = await supabase
    .from("profiles")
    .update({ avatar_url: publicUrl })
    .eq("id", user.id);

  if (error) return { status: "error" as const };

  revalidatePath("/profile");
  return { status: "success" as const, url: publicUrl };
}
