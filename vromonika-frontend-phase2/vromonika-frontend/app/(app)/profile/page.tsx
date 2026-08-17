import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AvatarUploader } from "./avatar-uploader";
import { ProfileForm } from "./profile-form";

export const metadata = { title: "প্রোফাইল — ভ্রমণিকা" };

const TABS = ["পোস্ট", "ভ্রমণ", "ছবি", "সংরক্ষিত"];

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [{ data: profile }, { data: divisions }, tripsCount, friendshipsA, friendshipsB] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single(),
    supabase.from("divisions").select("*").order("name_bn"),
    supabase.from("trips").select("id", { count: "exact", head: true }).eq("owner_id", user.id),
    supabase.from("friendships").select("id", { count: "exact", head: true }).eq("user_id_a", user.id),
    supabase.from("friendships").select("id", { count: "exact", head: true }).eq("user_id_b", user.id),
  ]);

  if (!profile) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-16 text-center">
        <p className="text-forest-800/60">প্রোফাইল খুঁজে পাওয়া যায়নি — কিছুক্ষণ পর আবার চেষ্টা করুন।</p>
      </div>
    );
  }

  const friendsCount = (friendshipsA.count ?? 0) + (friendshipsB.count ?? 0);
  const displayName = profile.display_name || profile.username;

  return (
    <div className="mx-auto max-w-2xl px-5 py-8 sm:px-8">
      <div className="rounded-3xl border border-forest-100 bg-white p-6 shadow-card sm:p-8">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-start sm:text-left">
          <AvatarUploader userId={user.id} initialUrl={profile.avatar_url} name={displayName} />
          <div className="flex-1">
            <h1 className="font-display text-xl font-bold text-forest-900">{displayName}</h1>
            <p className="text-sm text-forest-800/50">@{profile.username}</p>
            {profile.bio ? (
              <p className="mt-2 text-sm leading-relaxed text-forest-800/75">{profile.bio}</p>
            ) : (
              <p className="mt-2 text-sm italic text-forest-800/40">এখনো কোনো বায়ো যোগ করা হয়নি।</p>
            )}
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-forest-50 pt-6 sm:grid-cols-2">
          <div className="rounded-2xl bg-forest-50 px-4 py-3 text-center">
            <dt className="text-xs text-forest-700/60">মোট ভ্রমণ</dt>
            <dd className="mt-0.5 font-display text-lg font-bold text-forest-800">{tripsCount.count ?? 0}</dd>
          </div>
          <div className="rounded-2xl bg-lavender-100 px-4 py-3 text-center">
            <dt className="text-xs text-plum-600/70">বন্ধু</dt>
            <dd className="mt-0.5 font-display text-lg font-bold text-plum-700">{friendsCount}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-5 flex gap-1 overflow-x-auto rounded-2xl border border-forest-100 bg-white p-1.5">
        {TABS.map((tab, i) => (
          <span
            key={tab}
            className="flex-1 whitespace-nowrap rounded-xl px-3 py-2 text-center text-sm font-medium text-forest-900/30"
            title="শীঘ্রই আসছে"
          >
            {tab}
            {i > 0 && <span className="ml-1.5 text-[10px] align-middle">(শীঘ্রই)</span>}
          </span>
        ))}
      </div>

      <div className="mt-5 rounded-3xl border border-forest-100 bg-white p-6 shadow-card sm:p-8">
        <h2 className="mb-5 font-display text-base font-bold text-forest-900">প্রোফাইল সম্পাদনা</h2>
        <ProfileForm profile={profile} divisions={divisions ?? []} />
      </div>

      <form action="/auth/signout" method="post" className="mt-5">
        <button
          type="submit"
          className="w-full rounded-xl border border-red-100 bg-red-50 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-100"
        >
          লগ আউট করুন
        </button>
      </form>
    </div>
  );
}
