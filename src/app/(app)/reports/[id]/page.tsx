export const metadata = {
  title: "Report — AI Business Suite",
};

export const instant = false;

import { Suspense } from "react";
import ReportDetailClient from "./_client";

export default function ReportDetailPage() {
  return (
    <Suspense fallback={<div>Loading report...</div>}>
      <ReportDetailClient />
    </Suspense>
  );
}
