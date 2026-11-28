"use client";

import * as React from "react";

import { BeamBorder } from "@/components/ui/border-beam";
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
    <BeamBorder
      size="md"
      colorVariant="ocean"
      theme="dark"
      active
      strength={0.75}
      duration={3.8}
      beamWidth={1.5}
      borderRadius={16}
      className="rounded-2xl"
    >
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
        entityHeader={comp.kind === "team" ? "Team" : "Participant"}
        scoreHeader="Standing"
        className="mt-4 w-full"
      />
      </article>
    </BeamBorder>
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
      {/* Institution & UDAAN Header */}
      <header className="mb-8 flex items-center justify-between gap-4 rounded-2xl border border-white/12 bg-[#111215] px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <img
            src="/Assets/bce-logo.png"
            alt="Bhagalpur College of Engineering logo"
            width={52}
            height={52}
            className="h-11 w-11 shrink-0 rounded-full bg-white p-0.5 object-contain sm:h-13 sm:w-13"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold tracking-tight text-white sm:text-lg">
              Bhagalpur College of Engineering
            </p>
            <p className="text-xs text-zinc-400">
              UDAAN 2026 · Bhagalpur, Bihar
            </p>
          </div>
        </div>
        <img
          src="/Assets/ham-logo.png"
          alt="UDAAN Sports Club logo"
          width={48}
          height={56}
          className="h-12 w-auto shrink-0 rounded-lg bg-white/95 p-1 object-contain sm:h-14"
        />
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
              <BeamBorder
                key={comp.id}
                size="md"
                colorVariant="ocean"
                theme="dark"
                active
                strength={isActive ? 1 : 0.8}
                duration={3.3}
                beamWidth={1.5}
                borderRadius={12}
                className="h-full rounded-xl"
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(isActive ? "all" : comp.id)}
                  className={`group flex h-full w-full flex-col items-start rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                    isActive
                      ? "border-sky-400/80 bg-teal-500/20"
                      : "border-sky-400/35 bg-teal-950/30 hover:border-sky-300/70 hover:bg-teal-900/35"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-zinc-200">
                      {comp.code}. {comp.title}
                    </span>
                    {winner && (
                      <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                        {winner.rankLabel}
                      </span>
                    )}
                  </div>
                  {winner && (
                    <>
                      <span className="mt-2 text-base font-bold text-white">
                        {winner.name}
                      </span>
                      <span className="mt-0.5 text-xs text-teal-200/90">
                        {winner.members
                          ? winner.members
                          : SHOW_STUDENT_ROLL_NUMBERS && winner.rollNumber
                            ? `${winner.rankLabel} · ${winner.rollNumber}`
                            : winner.rankLabel}
                      </span>
                    </>
                  )}
                </button>
              </BeamBorder>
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
