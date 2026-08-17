"use client";

import { useActionState } from "react";
import { Mail } from "lucide-react";
import { sendMagicLink, type AuthActionState } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormMessage } from "@/components/ui/form-message";

const initialState: AuthActionState = { status: "idle" };

export function LoginForm({ next, isSignup }: { next: string; isSignup: boolean }) {
  const [state, formAction, isPending] = useActionState(sendMagicLink, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="next" value={next} />
      <div>
        <Label htmlFor="email">ইমেইল ঠিকানা</Label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-900/35" />
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="apni@example.com"
            className="pl-10"
          />
        </div>
      </div>

      {state.status !== "idle" && state.message ? (
        <FormMessage type={state.status === "success" ? "success" : "error"}>
          {state.message}
        </FormMessage>
      ) : null}

      <Button type="submit" className="w-full" isLoading={isPending}>
        {isSignup ? "লগ ইন লিংক পাঠান ও শুরু করুন" : "লগ ইন লিংক পাঠান"}
      </Button>

      <p className="text-center text-xs leading-relaxed text-forest-800/50">
        কোনো পাসওয়ার্ড লাগবে না — আমরা আপনার ইমেইলে একটি নিরাপদ লগ ইন লিংক পাঠাবো।
      </p>
    </form>
  );
}
