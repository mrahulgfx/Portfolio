import { Suspense } from "react";
import SectionHead from "@/components/ui/SectionHead";
import Tag from "@/components/ui/Tag";
import {
  FaGithub as GithubIcon,
  FaExternalLinkAlt as ArrowUpRight,
} from "react-icons/fa";
import {
  githubDisplayNames,
  githubOfflineHomepages,
  githubRepoDescriptions,
  profile,
} from "@/lib/data";

export const revalidate = 3600;

const GH_USER = profile.githubHandle;

type GhProfile = { public_repos: number; created_at: string };
type GhRepo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  fork: boolean;
  size: number;
  homepage: string | null;
  pushed_at: string;
};

function timeAgo(iso: string) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  const mins = Math.round(s / 60);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.round(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.round(months / 12)}y ago`;
}

const LANG_BARS = ["bg-lime", "bg-teal", "bg-ink-2", "bg-muted", "bg-faint"];

async function fetchGithub(): Promise<{ profile: GhProfile; repos: GhRepo[] } | null> {
  try {
    const [pRes, rRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GH_USER}`, { next: { revalidate: 3600 } }),
      fetch(
        `https://api.github.com/users/${GH_USER}/repos?sort=updated&per_page=100&type=public`,
        { next: { revalidate: 3600 } },
      ),
    ]);
    if (!pRes.ok || !rRes.ok) return null;
    return { profile: await pRes.json(), repos: await rRes.json() };
  } catch {
    return null;
  }
}

// Streams in behind a skeleton so a slow GitHub API never holds up the page.
async function GithubData() {
  const data = await fetchGithub();
  return data ? <GithubStats data={data} /> : <GithubError />;
}

export default function GithubSection() {
  return (
    <section id="github" className="py-24 max-sm:py-16">
      <div className="shell">
        <SectionHead
          index="04"
          label="GitHub"
          meta="Live from GitHub"
          title="Building in the open."
          lede="Public repositories and the languages in them, pulled from GitHub every hour."
        />

        <Suspense fallback={<GithubSkeleton />}>
          <GithubData />
        </Suspense>

        <div className="mt-8 flex justify-center">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-[600] text-pearl transition-transform hover:-translate-y-0.5"
          >
            <GithubIcon size={14} />
            See all repositories
            <ArrowUpRight size={13} className="opacity-70" />
          </a>
        </div>
      </div>
    </section>
  );
}

function GithubStats({ data }: { data: { profile: GhProfile; repos: GhRepo[] } }) {
  const { profile: gh, repos } = data;

  const langs: Record<string, number> = {};
  for (const r of repos) if (r.language) langs[r.language] = (langs[r.language] ?? 0) + 1;
  const langCount = Object.keys(langs).length;
  const active = repos.filter((r) => !r.fork && r.size > 0);
  const since = new Date(gh.created_at).getFullYear();

  const langRows = Object.entries(langs)
    .map(([name, n]) => ({ name, n }))
    .sort((a, b) => b.n - a.n)
    .slice(0, 5);
  const langTotal = langRows.reduce((s, x) => s + x.n, 0) || 1;

  const picks = repos
    .filter((r) => !r.fork)
    .map((r) => ({
      ...r,
      description: githubRepoDescriptions[r.name] ?? r.description,
    }))
    .filter((r) => r.description)
    .sort((a, b) => {
      const curated = Number(!!githubRepoDescriptions[b.name]) - Number(!!githubRepoDescriptions[a.name]);
      return curated || +new Date(b.pushed_at) - +new Date(a.pushed_at);
    })
    .slice(0, 6);

  return (
    <>
      {/* Same ruled strip as the hero stats: cells separated by 1px rules, not boxed. */}
      <dl className="grid grid-cols-2 gap-px border-y border-line bg-line lg:grid-cols-4">
        {[
          { k: gh.public_repos, v: "Public repositories" },
          { k: langCount, v: "Languages worked in" },
          { k: since, v: "On GitHub since" },
          { k: active.length, v: "Active repositories" },
        ].map((s, i) => (
          <div key={s.v} className={`flex flex-col bg-bg py-6 ${i % 2 ? "pl-6" : "pr-4"} ${i === 2 ? "lg:pl-6" : ""}`}>
            <dt className="kicker order-2 mt-2 text-faint">{s.v}</dt>
            <dd className="font-display text-4xl font-semibold leading-none tracking-[-0.04em] text-ink">{s.k}</dd>
          </div>
        ))}
      </dl>

      <div className="mb-12 mt-8">
        <div className="band-dark rounded-card px-7 py-6">
          <p className="kicker mb-5 text-lime">
            Languages across repositories
          </p>
          <div className="grid gap-2.5">
            {langRows.map((l, i) => {
              const pct = Math.round((l.n / langTotal) * 100);
              return (
                <div
                  key={l.name}
                  className="grid grid-cols-[120px_1fr_40px] items-center gap-3.5 max-sm:grid-cols-[90px_1fr_40px]"
                >
                  <span className="text-sm font-[550] text-ink-2">{l.name}</span>
                  <span className="relative h-2 overflow-hidden rounded-full bg-line">
                    <span
                      className={`absolute inset-y-0 left-0 min-w-1 rounded-full ${LANG_BARS[i] ?? "bg-faint"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </span>
                  <span className="text-sm text-muted">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {picks.length === 0 ? (
        <GithubEmpty />
      ) : (
        <ul className="grid border-t border-line md:grid-cols-2 md:gap-x-10">
          {picks.map((r) => (
            <li key={r.name} className="border-b border-line">
              <a
                href={r.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col gap-2 py-5"
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="inline-flex min-w-0 items-center gap-2 font-display text-lg font-semibold tracking-[-0.02em] text-ink underline-offset-4 group-hover:underline">
                    {githubDisplayNames[r.name] ?? r.name}
                    <ArrowUpRight size={11} aria-hidden className="text-faint" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </span>
                  {r.homepage && !githubOfflineHomepages.has(r.name) && (
                    <Tag size="sm" variant="accent">
                      Live
                    </Tag>
                  )}
                </span>
                {githubDisplayNames[r.name] && (
                  <span className="truncate font-mono text-2xs text-faint">
                    {profile.githubHandle}/{r.name}
                  </span>
                )}
                <span className="text-sm text-muted">{r.description}</span>
                <span className="tabular flex flex-wrap items-center gap-3.5 text-xs text-faint">
                  {r.language && (
                    <span className="inline-flex items-center gap-1.5 before:h-2 before:w-2 before:rounded-full before:bg-lime before:ring-1 before:ring-teal/30 before:content-['']">
                      {r.language}
                    </span>
                  )}
                  <span>Updated {timeAgo(r.pushed_at)}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function GithubError() {
  return (
    <div role="status" className="border-y border-line py-10">
      <p className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">GitHub didn&rsquo;t answer this time.</p>
      <p className="mt-2 max-w-[40em] text-sm text-muted">
        The API is rate-limited or down. The repositories are all still on the profile below, and this section
        refreshes within the hour.
      </p>
    </div>
  );
}

function GithubEmpty() {
  return (
    <div className="border-y border-line py-10">
      <p className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">No repositories to feature yet.</p>
      <p className="mt-2 text-sm text-muted">Everything public is on the profile below.</p>
    </div>
  );
}

/** Mirrors the loaded layout (stat strip, language bars, repo rows) so nothing jumps when data arrives. */
function GithubSkeleton() {
  const bar = "animate-pulse rounded-full bg-line";
  return (
    <div aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading GitHub data…</span>
      <div aria-hidden className="grid grid-cols-2 gap-px border-y border-line bg-line lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`bg-bg py-6 ${i % 2 ? "pl-6" : "pr-4"} ${i === 2 ? "lg:pl-6" : ""}`}>
            <div className={`${bar} h-9 w-16`} />
            <div className={`${bar} mt-3 h-3 w-28`} />
          </div>
        ))}
      </div>
      <div aria-hidden className="mb-12 mt-8 h-[214px] animate-pulse rounded-card bg-sink" />
      <ul aria-hidden className="grid border-t border-line md:grid-cols-2 md:gap-x-10">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <li key={i} className="grid gap-2.5 border-b border-line py-5">
            <div className={`${bar} h-5 w-32`} />
            <div className={`${bar} h-3 w-full`} />
            <div className={`${bar} h-3 w-2/3`} />
          </li>
        ))}
      </ul>
    </div>
  );
}
