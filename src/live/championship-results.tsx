"use client";

import * as React from "react";
import { Award, Crown, Medal, Trophy, User, Users } from "lucide-react";

import { LeaderboardPodium } from "@/components/ui/leaderboard-podium";
import {
  CHAMPIONSHIP_COMPETITIONS,
  SHOW_STUDENT_ROLL_NUMBERS,
  type ChampionshipCompetition,
  type ChampionshipEntry,
} from "@/src/live/championship-results-data";

const RANK_STYLE: Record<
  1 | 2 | 3,
  {
    card: string;
    badge: string;
    label: string;
    accent: string;
  }
> = {
  1: {
    card: "border-amber-400/50 bg-gradient-to-br from-amber-500/15 via-[#181512] to-[#121214] shadow-[0_0_28px_-12px_rgba(245,158,11,0.45)]",
    badge: "border-amber-400/40 bg-amber-400/15 text-amber-200",
    label: "text-amber-300",
    accent: "bg-amber-400 text-black",
  },
  2: {
    card: "border-zinc-400/30 bg-[#15161a]",
    badge: "border-zinc-300/30 bg-zinc-200/10 text-zinc-200",
    label: "text-zinc-200",
    accent: "bg-zinc-200 text-black",
  },
  3: {
    card: "border-orange-500/30 bg-[#171311]",
    badge: "border-orange-400/30 bg-orange-500/15 text-orange-200",
    label: "text-orange-300",
    accent: "bg-orange-400 text-black",
  },
};

function KindBadge({ kind }: { kind: ChampionshipCompetition["kind"] }) {
  const isTeam = kind === "team";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
        isTeam
          ? "border-sky-400/30 bg-sky-400/10 text-sky-200"
          : "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
      }`}
    >
      {isTeam ? (
        <Users className="size-3" aria-hidden="true" />
      ) : (
        <User className="size-3" aria-hidden="true" />
      )}
      {isTeam ? "Team / Group" : "Individual"}
    </span>
  );
}

function RankIcon({ rank }: { rank: 1 | 2 | 3 }) {
  if (rank === 1) return <Crown className="size-4 text-amber-300" aria-hidden="true" />;
  if (rank === 2) return <Medal className="size-4 text-zinc-200" aria-hidden="true" />;
  return <Award className="size-4 text-orange-300" aria-hidden="true" />;
}

function EntrySubtitle({ entry }: { entry: ChampionshipEntry }) {
  const parts: string[] = [];
  if (entry.members) parts.push(entry.members);
  if (entry.detail) parts.push(entry.detail);
  if (SHOW_STUDENT_ROLL_NUMBERS && entry.rollNumber) {
    parts.push(`Roll: ${entry.rollNumber}`);
  }
  if (parts.length === 0) return null;
  return (
    <p className="mt-1 text-xs leading-relaxed text-zinc-300">
      {parts.join(" · ")}
    </p>
  );
}

function CompetitionLeaderboardCard({
  comp,
}: {
  comp: ChampionshipCompetition;
}) {
  const podiumRankings = React.useMemo(
    () =>
      comp.entries.map((e) => ({
        userId: `${comp.id}-${e.rank}`,
        userName: e.name,
        rank: e.rank,
        value: 0,
      })),
    [comp],
  );
  const winner = comp.entries.find((e) => e.rank === 1);
  const runners = comp.entries.filter((e) => e.rank !== 1);

  return (
    <article
      aria-labelledby={`comp-heading-${comp.id}`}
      className="rounded-2xl border border-white/12 bg-[#111215] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[11px] font-semibold text-zinc-300">
              {comp.code}
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#ff6b2b]">
              {comp.category}
            </span>
            <KindBadge kind={comp.kind} />
          </div>
          <h2
            id={`comp-heading-${comp.id}`}
            className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl"
          >
            {comp.title}
          </h2>
        </div>
        <span className="text-xs font-medium text-zinc-400">
          {comp.entries.length} {comp.entries.length === 1 ? "ranked entry" : "ranked entries"}
        </span>
      </div>

      {/* Stepped Podium (2nd | 1st | 3rd) */}
      <div className="mt-6 rounded-xl border border-white/10 bg-[#0c0d10] px-3 pt-6 pb-0">
        <LeaderboardPodium
          rankings={podiumRankings}
          showValue={false}
          showAvatar={false}
          medalStyle="classic"
          size="default"
          className="text-white"
        />
      </div>

      {/* Winner Spotlight (1st Place) */}
      {winner && (
        <div
          className={`mt-5 rounded-xl border p-4 sm:p-5 ${RANK_STYLE[1].card}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${RANK_STYLE[1].accent}`}
            >
              <Crown className="size-3.5" aria-hidden="true" />
              {winner.rankLabel}
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-amber-300/90">
              Champion
            </span>
          </div>
          <h3 className="mt-3 text-lg font-bold text-white sm:text-xl">
            {winner.name}
          </h3>
          <EntrySubtitle entry={winner} />
        </div>
      )}

      {/* Runner-up & 3rd Place */}
      {runners.length > 0 && (
        <ol className="mt-4 grid list-none gap-3 p-0 sm:grid-cols-2" aria-label={`${comp.title} full rankings`}>
          {runners.map((entry) => {
            const st = RANK_STYLE[entry.rank];
            return (
              <li
                key={`${comp.id}-${entry.rank}-${entry.name}`}
                className={`rounded-xl border p-4 ${st.card}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${st.badge}`}
                  >
                    <RankIcon rank={entry.rank} />
                    {entry.rankLabel}
                  </span>
                </div>
                <p className="mt-2.5 text-base font-semibold text-white">
                  {entry.name}
                </p>
                <EntrySubtitle entry={entry} />
              </li>
            );
          })}
        </ol>
      )}
    </article>
  );
}

export function ChampionshipResultsView() {
  const [selectedId, setSelectedId] = React.useState<string>("all");

  const visibleCompetitions = React.useMemo(() => {
    if (selectedId === "all") return CHAMPIONSHIP_COMPETITIONS;
    return CHAMPIONSHIP_COMPETITIONS.filter((c) => c.id === selectedId);
  }, [selectedId]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-2 text-white sm:px-6 lg:px-8">
      {/* Championship Header */}
      <header className="mb-8 rounded-2xl border border-white/12 bg-gradient-to-br from-[#1b1512] via-[#121215] to-[#0d0e11] p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#ff6b2b]/40 bg-[#ff6b2b]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#ff8e5e]">
            <Trophy className="size-3.5" aria-hidden="true" />
            Official Final Results
          </div>
          <span className="text-xs font-medium text-zinc-300">
            BCE Bhagalpur · 27–30 Nov 2026
          </span>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300">
          Verified championship winners, runner-ups, and final podium rankings across all{" "}
          <strong className="text-white">{CHAMPIONSHIP_COMPETITIONS.length} competitions</strong> of UDAAN 2026.
        </p>
      </header>

      {/* At-a-glance Winners Strip */}
      <section aria-labelledby="sec-winners-overview" className="mb-8">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2
            id="sec-winners-overview"
            className="text-xs font-bold uppercase tracking-widest text-zinc-300"
          >
            Winners at a Glance
          </h2>
          <span className="text-xs text-zinc-400">Select any card to focus</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CHAMPIONSHIP_COMPETITIONS.map((comp) => {
            const winner = comp.entries[0];
            const isActive = selectedId === comp.id;
            return (
              <button
                key={comp.id}
                type="button"
                onClick={() => setSelectedId(isActive ? "all" : comp.id)}
                className={`group flex flex-col items-start rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b2b] ${
                  isActive
                    ? "border-amber-400 bg-amber-500/15"
                    : "border-white/10 bg-[#141417] hover:border-amber-400/50 hover:bg-[#19181c]"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-zinc-300">
                    {comp.code}. {comp.title}
                  </span>
                  <Crown className="size-4 shrink-0 text-amber-300" aria-hidden="true" />
                </div>
                {winner && (
                  <>
                    <span className="mt-2 text-base font-bold text-white">
                      {winner.name}
                    </span>
                    <span className="mt-0.5 text-xs text-amber-200/90">
                      {winner.members
                        ? winner.members
                        : SHOW_STUDENT_ROLL_NUMBERS && winner.rollNumber
                          ? `${winner.rankLabel} · ${winner.rollNumber}`
                          : winner.rankLabel}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Competition Selector */}
      <nav aria-label="Competition filter" className="mb-6">
        <div
          role="tablist"
          aria-label="Filter competition leaderboard"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === "all"}
            onClick={() => setSelectedId("all")}
            className={`min-h-11 cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b2b] ${
              selectedId === "all"
                ? "border-[#ff6b2b] bg-[#ff6b2b] text-black"
                : "border-white/15 bg-[#141417] text-zinc-200 hover:border-white/35"
            }`}
          >
            All Competitions ({CHAMPIONSHIP_COMPETITIONS.length})
          </button>
          {CHAMPIONSHIP_COMPETITIONS.map((comp) => {
            const active = selectedId === comp.id;
            return (
              <button
                key={comp.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(comp.id)}
                className={`min-h-11 cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b2b] ${
                  active
                    ? "border-[#ff6b2b] bg-[#ff6b2b] text-black"
                    : "border-white/15 bg-[#141417] text-zinc-200 hover:border-white/35"
                }`}
              >
                {comp.code}. {comp.title}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Leaderboards */}
      <section aria-label="Competition leaderboards" className="flex flex-col gap-6">
        {visibleCompetitions.map((comp) => (
          <CompetitionLeaderboardCard key={comp.id} comp={comp} />
        ))}
      </section>
    </div>
  );
}
