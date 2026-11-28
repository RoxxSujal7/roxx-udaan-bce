"use client";

import * as React from "react";
import { User, Users } from "lucide-react";

import { LeaderboardPodium } from "@/components/ui/leaderboard-podium";
import {
  LeaderboardTable,
  type Player,
} from "@/components/ui/leaderboard-table";
import {
  CHAMPIONSHIP_COMPETITIONS,
  SHOW_STUDENT_ROLL_NUMBERS,
  type ChampionshipCompetition,
  type ChampionshipEntry,
} from "@/src/live/championship-results-data";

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

function formatEntryHandle(entry: ChampionshipEntry): string | undefined {
  const parts: string[] = [];
  if (entry.members) parts.push(entry.members);
  if (entry.detail) parts.push(entry.detail);
  if (SHOW_STUDENT_ROLL_NUMBERS && entry.rollNumber) {
    parts.push(`Roll: ${entry.rollNumber}`);
  }
  return parts.length > 0 ? parts.join(" · ") : undefined;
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
  const tablePlayers = React.useMemo<Player[]>(
    () =>
      comp.entries.map((e) => ({
        id: `${comp.id}-${e.rank}`,
        rank: e.rank,
        name: e.name,
        handle: formatEntryHandle(e),
        score: e.rank,
        scoreLabel: e.rankLabel,
      })),
    [comp],
  );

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

      {/* Official Final Rankings Table */}
      <LeaderboardTable
        players={tablePlayers}
        variant="Comfortable"
        title={`${comp.title} — Final Rankings`}
        caption={`Official final rankings for ${comp.title}.`}
        entityHeader={comp.kind === "team" ? "Team / Group" : "Participant"}
        scoreHeader="Standing"
        className="mt-4 w-full"
      />
    </article>
  );
}

function ChampionshipTrophy({ className }: { className?: string }) {
  const uid = React.useId().replace(/:/g, "");
  const gCup = `trophy-cup-${uid}`;
  const gShine = `trophy-shine-${uid}`;
  const gDark = `trophy-dark-${uid}`;

  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 8px 18px rgba(245, 158, 11, 0.32))" }}
      className={className}
    >
      <defs>
        <linearGradient id={gCup} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#92400e" />
          <stop offset="22%" stopColor="#f59e0b" />
          <stop offset="48%" stopColor="#fef08a" />
          <stop offset="70%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <linearGradient id={gShine} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#fbbf24" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#92400e" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id={gDark} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#18181b" />
          <stop offset="50%" stopColor="#3f3f46" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
      </defs>

      {/* Finial & fluted lid */}
      <rect x="55" y="6" width="10" height="4" rx="1.5" fill={`url(#${gCup})`} stroke="#451a03" strokeWidth="0.8" />
      <path d="M56 10 Q60 19 40 23 L80 23 Q60 19 64 10 Z" fill={`url(#${gCup})`} stroke="#451a03" strokeWidth="0.8" />
      <ellipse cx="60" cy="24" rx="26" ry="4" fill={`url(#${gCup})`} stroke="#451a03" strokeWidth="0.8" />
      <rect x="33" y="24" width="54" height="6" rx="2" fill={`url(#${gCup})`} stroke="#451a03" strokeWidth="0.8" />

      {/* Left & right ornate flared handles */}
      <path
        d="M33 27 C17 20, 12 12, 18 11 C20 22, 16 37, 25 49 C30 56, 39 62, 46 66 L44 69 C34 64, 24 56, 19 47 C11 33, 12 17, 17 10 C22 10, 28 19, 34 24 Z"
        fill={`url(#${gCup})`}
        stroke="#451a03"
        strokeWidth="0.8"
      />
      <path
        d="M87 27 C103 20, 108 12, 102 11 C100 22, 104 37, 95 49 C90 56, 81 62, 74 66 L76 69 C86 64, 96 56, 101 47 C109 33, 108 17, 103 10 C98 10, 92 19, 86 24 Z"
        fill={`url(#${gCup})`}
        stroke="#451a03"
        strokeWidth="0.8"
      />

      {/* Main chalice body */}
      <path
        d="M34 30 L86 30 C86 55, 75 72, 60 76 C45 72, 34 55, 34 30 Z"
        fill={`url(#${gCup})`}
        stroke="#451a03"
        strokeWidth="0.9"
      />
      {/* Specular vertical highlight */}
      <path
        d="M52 33 C52 52, 54 65, 58 72 C62 65, 65 52, 66 33 Z"
        fill={`url(#${gShine})`}
      />
      {/* Acanthus base leaves */}
      <path d="M60 56 C56 62, 56 70, 60 75 C64 70, 64 62, 60 56 Z" fill="#fef08a" stroke="#78350f" strokeWidth="0.7" />
      <path d="M51 60 C48 65, 50 71, 56 74 C55 68, 54 63, 51 60 Z" fill="#f59e0b" stroke="#78350f" strokeWidth="0.7" />
      <path d="M69 60 C72 65, 70 71, 64 74 C65 68, 66 63, 69 60 Z" fill="#f59e0b" stroke="#78350f" strokeWidth="0.7" />

      {/* Stem & collars */}
      <ellipse cx="60" cy="78" rx="9" ry="3" fill={`url(#${gCup})`} stroke="#451a03" strokeWidth="0.8" />
      <path d="M55 80 C56 86, 56 91, 52 96 L68 96 C64 91, 64 86, 65 80 Z" fill={`url(#${gCup})`} stroke="#451a03" strokeWidth="0.8" />

      {/* Tiered gold pedestal */}
      <path d="M43 96 L77 96 L81 108 L39 108 Z" fill={`url(#${gCup})`} stroke="#451a03" strokeWidth="0.8" />
      <ellipse cx="60" cy="110" rx="25" ry="4" fill={`url(#${gCup})`} stroke="#451a03" strokeWidth="0.8" />
      <rect x="31" y="112" width="58" height="9" rx="2.5" fill={`url(#${gCup})`} stroke="#451a03" strokeWidth="0.8" />

      {/* Dark plinth */}
      <rect x="27" y="121" width="66" height="10" rx="3" fill={`url(#${gDark})`} stroke="#27272a" strokeWidth="0.8" />
    </svg>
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
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-500/10 p-2 sm:h-20 sm:w-20">
            <ChampionshipTrophy className="h-full w-full" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#ff6b2b]/40 bg-[#ff6b2b]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#ff8e5e]">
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
          </div>
        </div>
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
                  {winner && (
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                      {winner.rankLabel}
                    </span>
                  )}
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
