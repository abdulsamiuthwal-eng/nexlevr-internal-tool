export default function DashboardLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50">
      <div className="flex items-center gap-3 text-sm text-zinc-500">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-900 border-t-transparent" />
        <span>Loading workspace...</span>
      </div>
    </main>
  );
}
