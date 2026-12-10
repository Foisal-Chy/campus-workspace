import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const tones = {
  indigo: "bg-primary text-primary-foreground",
  violet: "bg-coral text-[oklch(0.25_0.04_175)]",
  emerald: "bg-sun text-[oklch(0.25_0.04_175)]",
};

export default function SummaryCard({ title, value, description, icon: Icon, tone = "indigo" }) {
  return (
    <Card className="lift group gap-4 py-5">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardDescription className="font-medium">{title}</CardDescription>
        {Icon && (
          <span
            className={cn(
              "grid size-10 place-items-center rounded-lg border-2 border-ink transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110",
              tones[tone]
            )}
          >
            <Icon className="size-5" aria-hidden="true" />
          </span>
        )}
      </CardHeader>
      <CardContent>
        <CardTitle className="truncate text-2xl font-display text-3xl font-bold" title={typeof value === "string" ? value : undefined}>
          {value}
        </CardTitle>
        {description && <p className="text-muted-foreground mt-1 truncate text-sm">{description}</p>}
      </CardContent>
    </Card>
  );
}
