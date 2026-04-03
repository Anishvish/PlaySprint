export function GamePageFallback() {
  return (
    <div className="panel flex min-h-[60vh] items-center justify-center">
      <div className="text-center">
        <div className="mx-auto h-14 w-14 animate-pulse rounded-full bg-white/10" />
        <p className="mt-4 text-sm text-white/60">Loading your next quick match...</p>
      </div>
    </div>
  );
}
