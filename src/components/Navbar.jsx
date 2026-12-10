import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { LogOut, Menu, NotebookPen, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function navLinkClass({ isActive }) {
  return cn(
    "nav-link rounded-lg px-4 py-2 text-sm font-bold transition-colors duration-200",
    isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
  );
}

function Avatar({ email }) {
  return (
    <span className="bg-coral grid size-8 shrink-0 place-items-center rounded-full border-2 border-ink text-sm font-bold text-[oklch(0.25_0.04_175)] uppercase">
      {email?.[0] ?? "?"}
    </span>
  );
}

export default function Navbar() {
  const { user, loading, signOutUser, displayName } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  async function handleSignOut() {
    await signOutUser();
    navigate("/login", { replace: true });
  }

  const links = (
    <>
      <NavLink to="/" end className={navLinkClass}>
        Home
      </NavLink>
      {user ? (
        <>
          <NavLink to="/dashboard" className={navLinkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/notes" className={navLinkClass}>
            My Notes
          </NavLink>
        </>
      ) : (
        !loading && (
          <>
            <NavLink to="/login" className={navLinkClass}>
              Login
            </NavLink>
            <NavLink to="/register" className={navLinkClass}>
              Register
            </NavLink>
          </>
        )
      )}
    </>
  );

  return (
    <header className="bg-background/90 sticky top-0 z-40 border-b-2 border-ink backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="bg-primary text-primary-foreground border-ink grid size-9 place-items-center rounded-lg border-2 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110">
            <NotebookPen className="size-5" aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight">
            Campus <span className="text-primary italic">Workspace</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          {user && (
            <>
              <div className="bg-card flex max-w-64 items-center gap-2 rounded-full border-2 border-ink py-1 pr-3 pl-1">
                <Avatar email={displayName || user.email} />
                <span className="text-muted-foreground truncate text-sm" title={user.email}>
                  {displayName || user.email}
                </span>
              </div>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut /> Sign out
              </Button>
            </>
          )}
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div className="animate-in fade-in slide-in-from-top-2 border-t duration-200 md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3" aria-label="Mobile">
            {links}
            {user && (
              <div className="mt-2 flex flex-col gap-3 border-t pt-3">
                <div className="flex items-center gap-2 px-1">
                  <Avatar email={displayName || user.email} />
                  <span className="text-muted-foreground truncate text-sm">{displayName || user.email}</span>
                </div>
                <Button variant="outline" onClick={handleSignOut}>
                  <LogOut /> Sign out
                </Button>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
