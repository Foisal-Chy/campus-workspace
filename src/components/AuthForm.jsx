import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { CircleAlert, CircleCheck, Eye, EyeOff, Lock, ShieldCheck, Smartphone } from "lucide-react";
import { auth } from "@/firebase";
import { useAuth } from "@/context/AuthContext";
import { DOMAIN_HELP, friendlyAuthError, isAcBdEmail } from "@/lib/auth-utils";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const points = [
  { icon: ShieldCheck, text: "Only verified .ac.bd emails can enter" },
  { icon: Lock, text: "Your notes stay private to your account" },
  { icon: Smartphone, text: "Works on your phone and your computer" },
];

export default function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const { flash, clearFlash } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (flash) {
      setNotice(flash);
      clearFlash();
    }
  }, [flash, clearFlash]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setNotice("");

    const cleanEmail = email.trim().toLowerCase();
    if (!isAcBdEmail(cleanEmail)) {
      setError(DOMAIN_HELP);
      return;
    }

    setBusy(true);
    try {
      if (isRegister) {
        const credential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
        await sendEmailVerification(credential.user);
        await signOut(auth);
        setPassword("");
        setNotice(`A verification link was sent to ${cleanEmail}. Verify it, then log in.`);
      } else {
        const credential = await signInWithEmailAndPassword(auth, cleanEmail, password);
        if (!credential.user.emailVerified) {
          await signOut(auth);
          setError("Please verify your institutional email using the link we sent before logging in.");
        }

      }
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogle() {
    setError("");
    setNotice("");
    setBusy(true);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      const result = await signInWithPopup(auth, provider);
      if (!isAcBdEmail(result.user.email)) {
        await signOut(auth);
        setError(DOMAIN_HELP);
      } else if (!result.user.emailVerified) {
        await signOut(auth);
        setError("Your Google account email must be verified before you can continue.");
      }
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card className="animate-rise printed mx-auto w-full max-w-4xl gap-0 overflow-hidden py-0 md:grid md:grid-cols-[5fr_6fr]">
      <div className="bg-primary text-primary-foreground relative hidden flex-col justify-between overflow-hidden border-r-2 border-ink p-10 md:flex">
        <div className="ruled absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="bg-coral animate-bob absolute -top-8 -right-8 size-28 rounded-full border-2 border-ink" aria-hidden="true" />
        <div className="relative">
          <p className="text-sm font-semibold tracking-wider text-primary-foreground/80 uppercase">Campus Workspace</p>
          <h2 className="mt-3 text-4xl leading-tight font-bold text-balance">
            {isRegister ? "Join your department's workspace." : "Good to see you again."}
          </h2>
          <p className="mt-3 text-primary-foreground/80">
            {isRegister
              ? "Create an account with your institutional email and start writing notes."
              : "Log in to pick up your notes where you left them."}
          </p>
        </div>
        <ul className="relative mt-10 space-y-4">
          {points.map(({ icon: Icon, text }) => (
            <li key={text} className="group flex items-center gap-3 text-sm font-medium">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg border-2 border-primary-foreground/40 transition-transform duration-300 group-hover:rotate-12">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-5 p-6 sm:p-10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {isRegister ? "Create your account" : "Welcome back"}
          </h1>
          <p className="text-muted-foreground mt-1.5 text-sm">
            {isRegister ? "Register with your institutional email." : "Log in with your institutional account."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="email">Institutional email</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@iiuc.ac.bd"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <p className="text-muted-foreground text-xs">Only addresses ending in .ac.bd are accepted.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="At least 6 characters"
                autoComplete={isRegister ? "new-password" : "current-password"}
                className="pr-11"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                minLength={6}
                required
              />
              <button
                type="button"
                className="text-muted-foreground hover:text-foreground absolute inset-y-0 right-0 grid w-11 cursor-pointer place-items-center"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((shown) => !shown)}
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>
          <Button type="submit" size="lg" className="w-full" disabled={busy}>
            {busy ? "Please wait..." : isRegister ? "Create account" : "Log in"}
          </Button>
        </form>

        <div className="flex items-center gap-3">
          <div className="bg-border h-px flex-1" />
          <span className="text-muted-foreground text-xs font-medium">OR</span>
          <div className="bg-border h-px flex-1" />
        </div>

        <Button type="button" variant="outline" size="lg" className="w-full" disabled={busy} onClick={handleGoogle}>
          Continue with Google (.ac.bd only)
        </Button>

        {error && (
          <Alert variant="destructive">
            <CircleAlert />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {notice && (
          <Alert variant="success">
            <CircleCheck />
            <AlertDescription>{notice}</AlertDescription>
          </Alert>
        )}

        <p className="text-muted-foreground text-center text-sm">
          {isRegister ? "Already registered? " : "New here? "}
          <Link to={isRegister ? "/login" : "/register"} className="text-primary font-semibold hover:underline">
            {isRegister ? "Log in" : "Create an account"}
          </Link>
        </p>
      </div>
    </Card>
  );
}
