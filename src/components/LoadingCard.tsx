export default function LoadingCard() {
  return (
    <div className="border border-newsify-border bg-newsify-dark p-6 animate-pulse">
      <div className="flex items-start justify-between mb-3">
        <div className="h-3 w-20 bg-newsify-border rounded"></div>
        <div className="h-3 w-16 bg-newsify-border rounded"></div>
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-5 bg-newsify-border rounded w-full"></div>
        <div className="h-5 bg-newsify-border rounded w-4/5"></div>
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-3 bg-newsify-border rounded w-full"></div>
        <div className="h-3 bg-newsify-border rounded w-3/4"></div>
      </div>
      <div className="flex items-center justify-between">
        <div className="h-4 w-32 bg-newsify-border rounded"></div>
        <div className="h-4 w-24 bg-newsify-border rounded"></div>
      </div>
    </div>
  );
}
