import Link from "next/link";
import { LoginForm } from "./login-form";

export const metadata = { title: "লগ ইন — ভ্রমণিকা" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string; next?: string }>;
}) {
  const { mode, next } = await searchParams;
  const isSignup = mode === "signup";

  return (
    <main className="flex min-h-dvh items-center justify-center bg-sand-50 px-5 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <Link href="/" className="font-display text-2xl font-bold text-forest-700">
            ভ্রমণিকা
          </Link>
          <h1 className="mt-4 font-display text-xl font-bold text-forest-900">
            {isSignup ? "নতুন অ্যাকাউন্ট খুলুন" : "আপনার অ্যাকাউন্টে লগ ইন করুন"}
          </h1>
          <p className="mt-1.5 text-sm text-forest-800/60">
            {isSignup
              ? "ইমেইল দিন — অ্যাকাউন্ট না থাকলে আমরা নতুন একটা তৈরি করে দেব।"
              : "আগের মতোই, শুধু ইমেইল দিয়ে লগ ইন করুন।"}
          </p>
        </div>

        <div className="rounded-3xl border border-forest-100 bg-white p-6 shadow-card sm:p-7">
          <LoginForm next={next ?? "/home"} isSignup={isSignup} />
        </div>

        <p className="mt-6 text-center text-sm text-forest-800/60">
          {isSignup ? (
            <>
              আগে থেকেই অ্যাকাউন্ট আছে?{" "}
              <Link href="/login" className="font-medium text-forest-700 hover:underline">
                লগ ইন করুন
              </Link>
            </>
          ) : (
            <>
              নতুন এসেছেন?{" "}
              <Link href="/login?mode=signup" className="font-medium text-forest-700 hover:underline">
                অ্যাকাউন্ট খুলুন
              </Link>
            </>
          )}
        </p>
      </div>
    </main>
  );
}
