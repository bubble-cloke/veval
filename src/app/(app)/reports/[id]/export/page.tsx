export const instant = false;

export const metadata = {
  title: "Export report — AI Business Suite",
};

import { Suspense } from "react";
import ReportExportClient from "./_client";

export default function ReportExportPage() {
  return (
    <Suspense fallback={<div>Loading export...</div>}>
      <ReportExportClient />
    </Suspense>
  );
}
