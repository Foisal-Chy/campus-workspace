import { LoaderCircle } from "lucide-react";

export default function PageLoader({ label = "Loading..." }) {
  return (
    <div role="status" className="text-muted-foreground flex items-center justify-center gap-2 py-24 text-sm">
      <LoaderCircle className="text-primary size-5 animate-spin" aria-hidden="true" />
      {label}
    </div>
  );
}
