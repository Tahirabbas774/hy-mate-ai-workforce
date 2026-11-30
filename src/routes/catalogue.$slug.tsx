import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Bot } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Button } from "@/components/ui/button";
import { CATALOGUE_INDUSTRIES } from "@/lib/industry-catalogue";

export const Route = createFileRoute("/catalogue/$slug")({
  loader: ({ params }) => {
    const industry = CATALOGUE_INDUSTRIES.find((i) => i.slug === params.slug);
    if (!industry) throw notFound();
    return { industry };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Industry not found" }] };
    const { industry } = loaderData;
    return {
      meta: [
        { title: `${industry.name} — ${industry.agents.length} AI Agents` },
        {
          name: "description",
          content: `The ${industry.name} AI workforce: ${industry.agents.slice(0, 5).join(", ")} and more.`,
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="p-10 text-center text-sm text-muted-foreground">
      That industry doesn’t exist.{" "}
      <Link to="/catalogue" className="text-primary underline">
        Browse the catalogue
      </Link>
    </div>
  ),
  component: IndustryCataloguePage,
});

function IndustryCataloguePage() {
  const { industry } = Route.useLoaderData();
  const idx = CATALOGUE_INDUSTRIES.findIndex((i) => i.slug === industry.slug);
  const prev = CATALOGUE_INDUSTRIES[idx - 1];
  const next = CATALOGUE_INDUSTRIES[idx + 1];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border bg-muted/30">
          <div className="mx-auto max-w-5xl px-5 py-14">
            <Link
              to="/catalogue"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" /> All 100 industries
            </Link>
            <p className="mt-6 text-sm font-medium text-primary">
              {String(industry.number).padStart(2, "0")} · {industry.group}
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight">{industry.name}</h1>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              A {industry.agents.length}-agent industry workforce. Activate individual agents, the
              complete pack, or a custom team — each trained on your own data, SOPs and policies.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/auth" search={{ mode: "signup" }}>
                  Activate this pack
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/pricing">See pricing</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 py-12">
          <ol className="grid gap-3 sm:grid-cols-2">
            {industry.agents.map((agent, i) => (
              <li
                key={agent}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-4"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Bot className="size-4" />
                </span>
                <span className="text-sm font-medium">{agent}</span>
                <span className="ml-auto text-xs text-muted-foreground">{i + 1}</span>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex justify-between gap-4 border-t border-border pt-6 text-sm">
            {prev ? (
              <Link to="/catalogue/$slug" params={{ slug: prev.slug }} className="text-primary">
                ← {prev.name}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link to="/catalogue/$slug" params={{ slug: next.slug }} className="text-primary">
                {next.name} →
              </Link>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
