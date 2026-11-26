import { Suspense } from "react";

export const metadata = {
  title: "Register — AI Business Suite",
  description: "Complete your AWS Marketplace subscription registration.",
};

import RegisterClient from "./_client";

export default function RegisterPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="h-8 w-24 bg-slate-200 rounded-full animate-pulse" />
      </div>
    }>
      <RegisterClient />
    </Suspense>
  );
}
