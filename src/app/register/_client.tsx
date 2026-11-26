"use client";

import { z } from "zod";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "@/lib/zod-schemas";
import { api } from "@/lib/api-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function RegisterClient() {
  const router = useRouter();
  const params = useSearchParams();
  const [state, setState] = useState<"idle" | "resolving" | "success" | "error" | "expired">("idle");
  const [error, setError] = useState<string | null>(null);

  const token = params.get("x-amzn-marketplace-token");
  const tokenExpired = params.get("token_expired") === "1";
  const alreadyRegistered = params.get("already_registered") === "1";

  if (tokenExpired) {
    setState("expired");
  } else if (alreadyRegistered) {
    setState("error");
    setError("This AWS account is already registered. Please sign in to link it.");
  }

  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      registrationToken: token || "",
      email: "",
      name: "",
      company: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof registerSchema>) => {
    setState("resolving");
    setError(null);
    try {
      await api.post("/api/marketplace/register", values);
      setState("success");
      router.push("/onboarding");
    } catch (err: any) {
      setState("error");
      if (err?.code === "TOKEN_EXPIRED") {
        setError("Your registration token has expired. Please return to AWS Marketplace and subscribe again to generate a new token.");
      } else if (err?.code === "ACCOUNT_LINKED") {
        setError("This AWS account is already registered. Please sign in.");
      } else {
        setError(err?.message || "Registration failed. Please try again.");
      }
    }
  };

  if (state === "success") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Account created</CardTitle>
            <CardDescription>Your AWS Marketplace subscription has been registered. Redirecting to onboarding...</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  if (state === "expired") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Card className="w-full max-w-md">
          <CardHeader className="border-b-0 pb-6">
            <CardTitle className="text-brand-700">Registration token expired</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="mb-6 text-slate-600">
              Your registration token has expired. Please return to AWS Marketplace and
              subscribe again to generate a new token.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="https://aws.amazon.com/marketplace"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-brand-700 transition-colors"
              >
                Return to AWS Marketplace
              </a>
              <a href="/login"                 className="w-full inline-flex items-center justify-center gap-2 border border-slate-300 bg-white px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-50 transition-colors">
                Already have an account? Sign in
              </a>
            </div>
            <div className="mt-6 pt-6 border-t border-slate-200">
              <p className="text-sm text-slate-500">
                Need help? Contact support at support@aibusinesssuite.example
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const hasToken = !!token;

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          {hasToken ? (
            <>
              <CardTitle>Complete registration</CardTitle>
              <CardDescription>
                Enter your email to finish setting up your AWS Marketplace subscription.
              </CardDescription>
            </>
          ) : (
            <>
              <CardTitle>Register your organization</CardTitle>
              <CardDescription>
                You need an active AWS Marketplace subscription to register.{" "}
                <a href="https://aws.amazon.com/marketplace" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:text-brand-700 font-medium">
                  Subscribe on AWS Marketplace
                </a>
                to get started.
              </CardDescription>
            </>
          )}
        </CardHeader>
        <CardContent className="pt-0">
          {state === "error" && (
            <div className="mb-4 p-3 rounded-md bg-error/10 border border-error/20 text-error text-sm">
              {error}
            </div>
          )}
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {!hasToken && (
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 mb-4">
                <p className="text-sm text-slate-600">
                  No registration token detected. Please start from the AWS Marketplace
                  listing to subscribe, then you'll be redirected here automatically.
                </p>
              </div>
            )}
            {hasToken ? (
              <>
                <div className="grid grid-cols-2 gap-4">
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
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Jane Doe"
                      {...form.register("name")}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company (optional)</Label>
                  <Input
                    id="company"
                    type="text"
                    placeholder="Agency name"
                    {...form.register("company")}
                  />
                </div>
                <input type="hidden" {...form.register("registrationToken")} />
              </>
            ) : null}
            <Button type="submit" disabled={state === "resolving"} className="w-full">
              {state === "resolving" ? "Activating subscription..." : hasToken ? "Create account" : "Request token"}
            </Button>
            <p className="text-xs text-slate-500 text-center mt-4">
              Your billing is handled entirely through AWS Marketplace. We never collect
              payment information.
            </p>
            <div className="mt-6 pt-6 border-t border-slate-200">
              <p className="text-sm text-slate-500">
                Already registered?{" "}
                <a href="/login" className="text-brand-600 hover:text-brand-700 font-medium">
                  Sign in
                </a>
              </p>
              <p className="text-sm text-slate-500">
                Need help? Contact support at support@aibusinesssuite.example
              </p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
