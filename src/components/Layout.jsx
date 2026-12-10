import { Outlet } from "react-router-dom";
import Navbar from "@/components/Navbar";

export default function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
        <Outlet />
      </main>
      <footer className="text-muted-foreground border-ink/40 border-t-2 border-dashed py-6 text-center text-sm">
        Campus Workspace · CSE-2340 · made by Foisal, IIUC CSE 3AM
      </footer>
    </div>
  );
}
