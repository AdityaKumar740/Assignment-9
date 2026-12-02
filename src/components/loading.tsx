export function Loading() {
  return (
    <div className="flex min-h-[420px] items-center justify-center px-5" role="status" aria-label="Loading">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-red/15 border-t-red" />
        <p className="mt-4 text-sm font-bold text-ink/60">Preparing something delicious...</p>
      </div>
    </div>
  );
}
