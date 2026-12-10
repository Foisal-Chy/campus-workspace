import { TriangleAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function ConfigError({ missing }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-xl items-center px-4">
      <Alert variant="destructive">
        <TriangleAlert />
        <AlertTitle>Firebase is not configured</AlertTitle>
        <AlertDescription>
          <p>
            Copy <code>.env.example</code> to <code>.env</code>, fill in your Firebase web app values and restart
            <code> npm run dev</code>. On Vercel, add the same variables under Project Settings → Environment
            Variables and redeploy.
          </p>
          <p>Missing: {missing.join(", ")}</p>
        </AlertDescription>
      </Alert>
    </div>
  );
}
