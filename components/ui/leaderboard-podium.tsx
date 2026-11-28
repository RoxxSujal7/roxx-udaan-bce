"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// Types (inlined)
interface LeaderboardRanking {
  userId: string;
  userName: string | null;
  rank: number;
  value: number;
  avatarUrl?: string | null;
}

// Variants
const podiumVariants = cva("flex items-end justify-center gap-4", {
  variants: {
    size: {
      sm: "gap-2",
      default: "gap-4",
      lg: "gap-6",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

// Metallic palettes matching gold (1), silver (2), bronze (3) laurel crests
const CREST_PALETTE = {
  1: {
    light: "#fef08a",
    mid: "#f59e0b",
    dark: "#92400e",
    edge: "#451a03",
    ribbonBack: "#78350f",
    glow: "drop-shadow(0 6px 14px rgba(245, 158, 11, 0.35))",
  },
  2: {
    light: "#ffffff",
    mid: "#cbd5e1",
    dark: "#64748b",
    edge: "#1e293b",
    ribbonBack: "#475569",
    glow: "drop-shadow(0 6px 12px rgba(203, 213, 225, 0.28))",
  },
  3: {
    light: "#fed7aa",
    mid: "#e07a3f",
    dark: "#853816",
    edge: "#431407",
    ribbonBack: "#6c270c",
    glow: "drop-shadow(0 6px 12px rgba(224, 122, 63, 0.3))",
  },
} as const;

const LEAF_PAIRS: Array<{ x: number; y: number; rot: number; s: number }> = [
  { x: 35, y: 66, rot: -48, s: 0.92 },
  { x: 28, y: 56, rot: -34, s: 0.96 },
  { x: 23, y: 45, rot: -18, s: 1.0 },
  { x: 22, y: 33, rot: -2, s: 0.98 },
  { x: 26, y: 22, rot: 16, s: 0.92 },
  { x: 34, y: 13, rot: 36, s: 0.82 },
];

function LaurelRankCrest({
  rank,
  className,
}: {
  rank: 1 | 2 | 3;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, "");
  const pal = CREST_PALETTE[rank];
  const gradMain = `crest-main-${uid}`;
  const gradRibbon = `crest-ribbon-${uid}`;

  return (
    <svg
      viewBox="0 0 120 104"
      fill="none"
      aria-hidden="true"
      style={{ filter: pal.glow }}
      className={cn("select-none", className)}
    >
      <defs>
        <linearGradient id={gradMain} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={pal.light} />
          <stop offset="48%" stopColor={pal.mid} />
          <stop offset="100%" stopColor={pal.dark} />
        </linearGradient>
        <linearGradient id={gradRibbon} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={pal.dark} />
          <stop offset="28%" stopColor={pal.mid} />
          <stop offset="52%" stopColor={pal.light} />
          <stop offset="76%" stopColor={pal.mid} />
          <stop offset="100%" stopColor={pal.dark} />
        </linearGradient>
      </defs>

      {/* Subtle circular orbit wire at base */}
      <ellipse
        cx="60"
        cy="75"
        rx="28"
        ry="14"
        stroke={`url(#${gradMain})`}
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />

      {/* Left & mirrored right laurel branches */}
      <path
        d="M44 74 C24 62, 18 38, 36 10"
        stroke={`url(#${gradMain})`}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M76 74 C96 62, 102 38, 84 10"
        stroke={`url(#${gradMain})`}
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {LEAF_PAIRS.map((leaf, idx) => (
        <React.Fragment key={idx}>
          <g transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rot}) scale(${leaf.s})`}>
            <path
              d="M0 0 C-5 -6, -5 -13, 0 -17 C5 -13, 5 -6, 0 0 Z"
              fill={`url(#${gradMain})`}
              stroke={pal.edge}
              strokeWidth="0.7"
            />
            <path
              d="M0 -1 L0 -14"
              stroke={pal.edge}
              strokeOpacity="0.45"
              strokeWidth="0.6"
            />
          </g>
          <g
            transform={`translate(${120 - leaf.x}, ${leaf.y}) rotate(${-leaf.rot}) scale(${leaf.s})`}
          >
            <path
              d="M0 0 C-5 -6, -5 -13, 0 -17 C5 -13, 5 -6, 0 0 Z"
              fill={`url(#${gradMain})`}
              stroke={pal.edge}
              strokeWidth="0.7"
            />
            <path
              d="M0 -1 L0 -14"
              stroke={pal.edge}
              strokeOpacity="0.45"
              strokeWidth="0.6"
            />
          </g>
        </React.Fragment>
      ))}

      {/* Bold metallic rank numeral */}
      <text
        x="60"
        y="57"
        textAnchor="middle"
        fill={`url(#${gradMain})`}
        stroke={pal.edge}
        strokeWidth="1.2"
        fontSize="40"
        fontWeight="700"
        fontFamily='"Cinzel", "Cinzel Fallback", Georgia, serif'
        style={{ fontVariantNumeric: "tabular-nums lining-nums" }}
      >
        {rank}
      </text>

      {/* Ribbon back tails */}
      <path
        d="M24 68 L14 71 L19 84 L29 80 Z"
        fill={pal.ribbonBack}
        stroke={pal.edge}
        strokeWidth="0.7"
      />
      <path
        d="M96 68 L106 71 L101 84 L91 80 Z"
        fill={pal.ribbonBack}
        stroke={pal.edge}
        strokeWidth="0.7"
      />

      {/* Curved metallic front banner ribbon */}
      <path
        d="M23 64 Q60 76 97 64 L94 79 Q60 91 26 79 Z"
        fill={`url(#${gradRibbon})`}
        stroke={pal.edge}
        strokeWidth="0.9"
      />

      {/* Specular star glints */}
      <path
        d="M52 24 L53.3 27.2 L56.5 28.5 L53.3 29.8 L52 33 L50.7 29.8 L47.5 28.5 L50.7 27.2 Z"
        fill="#ffffff"
        fillOpacity="0.9"
      />
      <path
        d="M88 58 L88.9 60.2 L91.1 61.1 L88.9 62 L88 64.2 L87.1 62 L84.9 61.1 L87.1 60.2 Z"
        fill="#ffffff"
        fillOpacity="0.8"
      />
    </svg>
  );
}

// Podium styles for each position
const PODIUM_CONFIG = {
  1: {
    color: "text-rank-1",
    bg: "bg-rank-1/60",
    ringColor: "ring-rank-1/50",
    height: "h-32",
    heightSm: "h-24",
    heightLg: "h-40",
  },
  2: {
    color: "text-rank-2",
    bg: "bg-rank-2/30",
    ringColor: "ring-rank-2/50",
    height: "h-24",
    heightSm: "h-20",
    heightLg: "h-32",
  },
  3: {
    color: "text-rank-3",
    bg: "bg-rank-3/50",
    ringColor: "ring-rank-3/50",
    height: "h-20",
    heightSm: "h-16",
    heightLg: "h-28",
  },
} as const;

// Props
interface LeaderboardPodiumProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof podiumVariants> {
  /** Top 3 rankings (expects at least 1, ideally 3) */
  rankings: LeaderboardRanking[];
  /** Show value below name */
  showValue?: boolean;
  /** Show avatar */
  showAvatar?: boolean;
  /** Crown badge style variant */
  medalStyle?: "classic" | "modern" | "minimal";
}

const LeaderboardPodium = React.forwardRef<
  HTMLDivElement,
  LeaderboardPodiumProps
>(
  (
    {
      className,
      size,
      rankings,
      showValue = true,
      showAvatar = true,
      medalStyle = "classic",
      ...props
    },
    ref,
  ) => {
    // Get top 3, reorder for podium display: 2nd, 1st, 3rd
    const top3 = rankings.slice(0, 3);
    const podiumOrder = [
      top3.find((r) => r.rank === 2),
      top3.find((r) => r.rank === 1),
      top3.find((r) => r.rank === 3),
    ].filter(Boolean) as LeaderboardRanking[];

    if (podiumOrder.length === 0) {
      return null;
    }

    const crestSize = {
      sm: "h-14 w-16",
      default: "h-20 w-24",
      lg: "h-24 w-28",
    }[size ?? "default"];

    const avatarSize = {
      sm: "h-10 w-10 text-sm",
      default: "h-14 w-14 text-lg",
      lg: "h-20 w-20 text-2xl",
    }[size ?? "default"];

    const textSize = {
      sm: "text-xs",
      default: "text-sm",
      lg: "text-base",
    }[size ?? "default"];

    return (
      <div
        ref={ref}
        className={cn(podiumVariants({ size }), className)}
        role="list"
        aria-label="Top 3 rankings"
        {...props}
      >
        {podiumOrder.map((ranking) => {
          const config = PODIUM_CONFIG[ranking.rank as 1 | 2 | 3];
          if (!config) return null;

          const displayName =
            ranking.userName || `User ${ranking.userId.slice(0, 6)}`;
          const avatarSrc =
            ranking.avatarUrl ??
            `https://i.pravatar.cc/96?u=${encodeURIComponent(ranking.userId)}`;
          const podiumHeight = {
            sm: config.heightSm,
            default: config.height,
            lg: config.heightLg,
          }[size ?? "default"];

          const itemLabel = `Rank ${ranking.rank}: ${displayName}${showValue ? `, ${ranking.value.toLocaleString()}` : ""}`;

          return (
            <div
              key={ranking.userId}
              role="listitem"
              aria-label={itemLabel}
              className="flex flex-col items-center"
            >
              {/* Metallic laurel rank crest (or avatar when enabled) */}
              <div className="relative mb-2 flex items-center justify-center" aria-hidden="true">
                {showAvatar ? (
                  <img
                    src={avatarSrc}
                    alt={`${displayName} avatar`}
                    className={cn("rounded-full object-cover", avatarSize)}
                  />
                ) : (
                  <LaurelRankCrest
                    rank={ranking.rank as 1 | 2 | 3}
                    className={crestSize}
                  />
                )}
              </div>

              {/* Name */}
              <span
                className={cn(
                  "max-w-24 truncate text-center font-medium sm:max-w-32",
                  textSize,
                )}
                title={displayName}
              >
                {displayName}
              </span>

              {/* Value */}
              {showValue && (
                <span
                  className={cn(
                    "text-muted-foreground tabular-nums",
                    size === "sm" ? "text-xs" : "text-sm",
                  )}
                >
                  {ranking.value.toLocaleString()}
                </span>
              )}

              {/* Podium block */}
              <div
                aria-hidden="true"
                className={cn(
                  "mt-2 w-22 rounded-t-lg",
                  size === "sm" && "w-20",
                  size === "lg" && "w-24",
                  podiumHeight,
                  config.bg,
                  medalStyle === "modern" && "rounded-t-xl",
                )}
              >
                <div
                  className={cn(
                    "font-display tabular-lining flex h-8 items-center justify-center font-bold",
                    config.color,
                  )}
                >
                  {ranking.rank}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  },
);
LeaderboardPodium.displayName = "LeaderboardPodium";

export { LeaderboardPodium, podiumVariants };
export type { LeaderboardPodiumProps, LeaderboardRanking };
