"use client";

import { z } from "zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { magicLinkSchema } from "@/lib/zod-schemas";
import { api } from "@/lib/api-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function LoginClient() {
  const [state, setState] = useState<"idle" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [devLink, setDevLink] = useState<string | null>(null);

  const form = useForm<z.infer<typeof magicLinkSchema>>({
    resolver: zodResolver(magicLinkSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: z.infer<typeof magicLinkSchema>) => {
    setState("idle");
    setError(null);
    setDevLink(null);
    try {
      const result = await api.post<{ devVerifyUrl?: string }>("/v1/auth/magic-link", { email: values.email });
      if (result?.devVerifyUrl) setDevLink(result.devVerifyUrl);
      setState("sent");
    } catch (err: any) {
      setError(err?.message || "Failed to send magic link. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>
            Enter your email and we&apos;ll send you a magic link to access your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          {state === "sent" && devLink && (
            <div className="mb-4 p-3 rounded-lg bg-brand-50 border border-brand-200 text-brand-800 text-sm">
              <p className="font-medium">Development mode: email delivery is off.</p>
              <p className="mt-1 mb-2">This link signs you in without a mailbox.</p>
              <a href={devLink} className="inline-flex items-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-brand-700">
                Open sign-in link
              </a>
            </div>
          )}
          {state === "sent" && !devLink && (
            <div className="mb-4 p-3 rounded-lg bg-green-50 border border-green-200 text-green-800 text-sm">
              Magic link sent. Check your email and click the link to sign in.
            </div>
          )}
          {error && (
            <div className="mb-4 p-3 rounded-md bg-error/10 border border-error/20 text-error text-sm">
              {error}
            </div>
          )}
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@agency.com"
                {...form.register("email")}
                required
              />
              {form.formState.errors.email && (
                <p className="text-error text-xs">{form.formState.errors.email.message}</p>
              )}
            </div>
            <Button type="submit" disabled={state === "sent"} className="w-full">
              {state === "sent" ? "Link sent" : "Send magic link"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="pt-6 border-t border-slate-200">
          <p className="text-sm text-slate-500 text-center">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-brand-600 hover:text-brand-700 font-medium">
              Register via AWS Marketplace
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
