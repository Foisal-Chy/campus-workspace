import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, MailCheck, PenLine, ShieldCheck, Smartphone, StickyNote, UserPlus } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: ShieldCheck,
    title: "Institutional access",
    text: "Only verified .ac.bd email addresses can enter the workspace.",
    badge: "bg-primary text-primary-foreground",
  },
  {
    icon: StickyNote,
    title: "Private notes",
    text: "Add, edit and delete your own notes. Nobody else can read them.",
    badge: "bg-coral text-[oklch(0.25_0.04_175)]",
  },
  {
    icon: Smartphone,
    title: "Works on any screen",
    text: "A clean layout that adapts from phones to desktop computers.",
    badge: "bg-sun text-[oklch(0.25_0.04_175)]",
  },
];

const steps = [
  { icon: UserPlus, title: "Register", text: "Sign up with your .ac.bd email address." },
  { icon: MailCheck, title: "Verify", text: "Open the link we email you to confirm it is yours." },
  { icon: PenLine, title: "Write", text: "Log in and keep your notes in one safe place." },
];

const ticker = ["Private notes", "Verified .ac.bd", "Made for IIUC", "Write it down", "Your own space"];

function StickyWall() {
  return (
    <div className="relative mx-auto hidden h-[27rem] w-full max-w-md lg:block" aria-hidden="true">
      <div
        className="animate-pop bg-[oklch(0.93_0.12_98)] printed tape absolute top-3 left-0 w-60 rounded-lg p-5 text-[oklch(0.25_0.04_175)] transition-transform duration-300 hover:rotate-0 hover:scale-105 [--tilt:-5deg]"
        style={{ rotate: "-5deg", animationDelay: "0.2s" }}
      >
        <p className="font-display text-lg font-bold">Database lecture</p>
        <p className="mt-2 text-sm leading-6">Normalisation: 1NF, 2NF, 3NF. Revise joins before the lab.</p>
      </div>

      <div
        className="animate-pop printed absolute top-36 right-0 w-56 rounded-lg bg-[oklch(0.9_0.07_20)] p-5 text-[oklch(0.25_0.04_175)] transition-transform duration-300 hover:rotate-0 hover:scale-105"
        style={{ rotate: "4deg", animationDelay: "0.4s" }}
      >
        <p className="font-display text-lg font-bold">Viva checklist</p>
        <ul className="mt-3 space-y-2 text-sm">
          {["React Router", "Firebase rules", "ShadCN"].map((item, i) => (
            <li key={item} className="flex items-center gap-2">
              <span className={`grid size-4 place-items-center rounded-sm border-2 border-[oklch(0.25_0.04_175)] ${i < 2 ? "bg-[oklch(0.25_0.04_175)] text-white" : ""}`}>
                {i < 2 && <BadgeCheck className="size-3" />}
              </span>
              <span className={i < 2 ? "line-through opacity-60" : ""}>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div
        className="animate-pop printed ruled absolute bottom-2 left-6 w-52 rounded-lg bg-[oklch(0.92_0.07_165)] p-5 text-[oklch(0.25_0.04_175)] transition-transform duration-300 hover:rotate-0 hover:scale-105"
        style={{ rotate: "-2deg", animationDelay: "0.6s" }}
      >
        <p className="font-display text-lg font-bold">Lab report</p>
        <p className="mt-1 text-sm">Submit before Thursday.</p>
      </div>

      <div className="animate-wobble bg-coral printed absolute right-6 bottom-6 grid size-28 place-items-center rounded-full text-center text-[oklch(0.25_0.04_175)]">
        <span className="font-display text-sm leading-tight font-bold">
          verified
          <br />
          .ac.bd
          <br />
          only
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  const { user, loading } = useAuth();

  return (
    <div className="space-y-20 sm:space-y-28">
      <section className="grid items-center gap-12 pt-4 lg:grid-cols-2 lg:pt-8">
        <div className="text-center lg:text-left">
          <span className="animate-rise bg-card inline-flex items-center gap-2 rounded-full border-2 border-ink px-4 py-1.5 text-sm font-bold">
            <span className="bg-coral size-2.5 rounded-full" />
            Department workspace
          </span>
          <h1 className="animate-rise mt-6 text-5xl leading-[1.05] font-bold tracking-tight text-balance sm:text-7xl" style={{ animationDelay: "0.1s" }}>
            Your campus notes, safe and <span className="marker">organised</span>.
          </h1>
          <p className="animate-rise text-muted-foreground mx-auto mt-6 max-w-xl text-base text-pretty sm:text-lg lg:mx-0" style={{ animationDelay: "0.2s" }}>
            Campus Workspace is a lightweight online space where students sign in with their institutional email
            and keep personal notes in one place.
          </p>
          <div className="animate-rise mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start" style={{ animationDelay: "0.3s" }}>
            {user ? (
              <Button asChild size="lg">
                <Link to="/dashboard">
                  Go to dashboard <ArrowRight />
                </Link>
              </Button>
            ) : (
              !loading && (
                <>
                  <Button asChild size="lg">
                    <Link to="/login">
                      Sign in <ArrowRight />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link to="/register">Register</Link>
                  </Button>
                </>
              )
            )}
          </div>
        </div>
        <StickyWall />
      </section>

      <div className="bg-primary text-primary-foreground printed overflow-hidden rounded-xl" aria-hidden="true">
        <div className="animate-slide flex w-max items-center gap-10 py-3 whitespace-nowrap">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((word, i) => (
            <span key={i} className="font-display flex items-center gap-10 text-lg font-medium italic">
              {word}
              <span className="text-sun not-italic">✦</span>
            </span>
          ))}
        </div>
      </div>

      <section className="space-y-10">
        <div className="text-center">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Everything you need, <span className="marker">nothing</span> you don't
          </h2>
          <p className="text-muted-foreground mx-auto mt-4 max-w-xl">Simple tools, built around your institutional account.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text, badge }, index) => (
            <Card key={title} className="animate-rise lift group gap-4 py-7" style={{ animationDelay: `${index * 120}ms` }}>
              <CardHeader className="gap-3">
                <span
                  className={`mb-1 grid size-12 place-items-center rounded-lg border-2 border-ink transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110 ${badge}`}
                >
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <CardTitle className="text-xl font-bold">{title}</CardTitle>
                <CardDescription className="text-sm leading-6">{text}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-10">
        <h2 className="text-center text-4xl font-bold tracking-tight sm:text-5xl">Up and running in three steps</h2>
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <li
              key={title}
              className="bg-card group relative rounded-xl border-2 border-dashed border-ink/60 p-6 pt-8 transition-transform duration-300 hover:-translate-y-1 hover:rotate-1"
            >
              <span className="font-display bg-coral absolute -top-5 left-5 grid size-11 place-items-center rounded-full border-2 border-ink text-xl font-bold text-[oklch(0.25_0.04_175)]">
                {index + 1}
              </span>
              <Icon className="text-primary size-7 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="text-muted-foreground mt-1 text-sm leading-6">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {!user && !loading && (
        <section className="bg-primary text-primary-foreground printed relative overflow-hidden rounded-xl px-6 py-14 text-center">
          <div className="ruled absolute inset-0 opacity-30" aria-hidden="true" />
          <div className="relative">
            <h2 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">Ready to start writing?</h2>
            <p className="mx-auto mt-3 max-w-md opacity-85">Create your free account with your institutional email.</p>
            <Button asChild size="lg" variant="light" className="mt-8">
              <Link to="/register">
                Create your account <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}
