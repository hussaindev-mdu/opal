/** Shown while a lazily loaded route chunk is fetched. */
export default function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-live="polite">
      <span className="sr-only">Loading page</span>
      <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-royal-100 border-t-royal-800 motion-reduce:animate-none" aria-hidden="true" />
    </div>
  )
}
