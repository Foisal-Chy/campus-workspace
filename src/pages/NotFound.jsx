import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="animate-rise py-16 text-center sm:py-24">
      <p className="text-primary animate-bob font-display text-8xl leading-none font-bold sm:text-9xl" aria-hidden="true">
        404
      </p>
      <h1 className="mt-6 text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="text-muted-foreground mx-auto mt-2 max-w-sm">
        The page you are looking for does not exist or has been moved.
      </p>
      <Button asChild size="lg" className="mt-8">
        <Link to="/">
          <Home /> Back to home
        </Link>
      </Button>
    </div>
  );
}
