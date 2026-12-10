import { Skeleton } from "@/components/ui/skeleton";

export default function ListSkeleton({ count = 3 }) {
  return (
    <div role="status" aria-label="Loading notes" className="space-y-4">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="bg-card/60 flex gap-4 rounded-xl border-2 border-dashed p-5">
          <Skeleton className="size-11 shrink-0 rounded-lg" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
