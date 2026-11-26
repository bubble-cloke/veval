export const dynamic = "force-dynamic";

export default function Loading() {
  return (
    <div className="h-screen flex items-center justify-center bg-slate-50">
      <div className="h-8 w-24 bg-slate-200 rounded-full animate-pulse" />
    </div>
  );
}
