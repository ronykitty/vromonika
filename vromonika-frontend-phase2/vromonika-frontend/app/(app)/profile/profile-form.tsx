"use client";

import { useActionState } from "react";
import { updateProfile, type ProfileActionState } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { FormMessage } from "@/components/ui/form-message";
import type { Division, Profile } from "@/lib/types/database";

const initialState: ProfileActionState = { status: "idle" };

export function ProfileForm({ profile, divisions }: { profile: Profile; divisions: Division[] }) {
  const [state, formAction, isPending] = useActionState(updateProfile, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <Label htmlFor="display_name">নাম</Label>
        <Input id="display_name" name="display_name" defaultValue={profile.display_name ?? ""} placeholder="আপনার নাম" />
      </div>

      <div>
        <Label htmlFor="username">ইউজারনেম</Label>
        <div className="flex items-center rounded-xl border border-forest-200 bg-white focus-within:border-forest-400">
          <span className="pl-4 text-sm text-forest-900/40">@</span>
          <input
            id="username"
            name="username"
            defaultValue={profile.username}
            required
            pattern="[a-z0-9_]{3,20}"
            className="h-11 w-full rounded-xl bg-transparent px-1.5 text-[15px] focus:outline-none"
            placeholder="username"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="bio">বায়ো</Label>
        <Textarea id="bio" name="bio" rows={3} maxLength={280} defaultValue={profile.bio ?? ""} placeholder="নিজের সম্পর্কে দুই লাইন লিখুন..." />
      </div>

      <div>
        <Label htmlFor="home_division_id">নিজের বিভাগ</Label>
        <select
          id="home_division_id"
          name="home_division_id"
          defaultValue={profile.home_division_id ?? ""}
          className="h-11 w-full rounded-xl border border-forest-200 bg-white px-4 text-[15px] focus:border-forest-400 focus:outline-none"
        >
          <option value="">নির্বাচন করুন</option>
          {divisions.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name_bn}
            </option>
          ))}
        </select>
      </div>

      {state.status !== "idle" && state.message ? (
        <FormMessage type={state.status === "success" ? "success" : "error"}>{state.message}</FormMessage>
      ) : null}

      <Button type="submit" isLoading={isPending} className="w-full sm:w-auto">
        সংরক্ষণ করুন
      </Button>
    </form>
  );
}
