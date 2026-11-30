import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Search, Users } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Input } from "@/components/ui/input";
import { CATALOGUE, CATALOGUE_INDUSTRIES } from "@/lib/industry-catalogue";

const TOTAL_AGENTS = CATALOGUE_INDUSTRIES.reduce((n, i) => n + i.agents.length, 0);

export const Route = createFileRoute("/catalogue/")({
  head: () => ({
    meta: [
      { title: "Global AI Workforce — 100 Industries Agent Catalogue" },
      {
        name: "description",
        content: `100 industries, ${TOTAL_AGENTS.toLocaleString()} specialised AI agents — voice, chat, sales, operations and workflow agents for every business.`,
      },
    ],
  }),
  component: CataloguePage,
});

function CataloguePage() {
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();

  const groups = useMemo(() => {
    if (!term) return CATALOGUE;
    return CATALOGUE.map((g) => ({
      ...g,
      industries: g.industries.filter(
        (i) =>
          i.name.toLowerCase().includes(term) ||
          i.agents.some((a) => a.toLowerCase().includes(term)),
      ),
    })).filter((g) => g.industries.length);
  }, [term]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border bg-muted/30">
          <div className="mx-auto max-w-6xl px-5 py-16 text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-primary">
              Master Catalogue v1.0
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              Global AI Workforce
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              100 industries · {TOTAL_AGENTS.toLocaleString()} specialised agents. Activate a single
              agent, a full industry pack, or build your own custom workforce.
            </p>
            <div className="relative mx-auto mt-8 max-w-md">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search industries or agents…"
                className="pl-9"
              />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-5 py-12">
          {groups.length === 0 && (
            <p className="text-center text-sm text-muted-foreground">No matches.</p>
          )}
          {groups.map((group) => (
            <section key={group.name} className="mb-14">
              <h2 className="text-2xl font-bold tracking-tight">{group.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {group.industries.length} industries
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {group.industries.map((ind) => (
                  <Link
                    key={ind.slug}
                    to="/catalogue/$slug"
                    params={{ slug: ind.slug }}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:border-primary/30 hover:shadow-lift"
                  >
                    <span className="text-xs font-semibold text-primary">
                      {String(ind.number).padStart(2, "0")}
                    </span>
                    <h3 className="mt-1 text-lg font-bold tracking-tight">{ind.name}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                      {ind.agents.slice(0, 4).join(" · ")}
                    </p>
                    <div className="mt-auto flex items-center justify-between border-t border-border pt-4 text-sm">
                      <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                        <Users className="size-4" />
                        {ind.agents.length} agents
                      </span>
                      <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
