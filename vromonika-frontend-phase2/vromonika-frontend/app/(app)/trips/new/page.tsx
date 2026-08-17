import Link from "next/link";
import { Luggage } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "নতুন ভ্রমণ — ভ্রমণিকা" };

export default function NewTripPlaceholder() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-5 py-20 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
        <Luggage className="h-7 w-7" />
      </div>
      <h1 className="mt-5 font-display text-lg font-bold text-forest-900">
        ভ্রমণ যোগ করার ফিচারটি তৈরি হচ্ছে
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-forest-800/60">
        অ্যাকাউন্ট আর প্রোফাইল রেডি — এরপরের ধাপে ভ্রমণ যোগ করার পুরো ফর্ম (জায়গা, ছবি,
        খরচ, রেটিং) চালু হবে।
      </p>
      <Link href="/home" className="mt-6">
        <Button variant="outline">হোমে ফিরে যান</Button>
      </Link>
    </div>
  );
}
