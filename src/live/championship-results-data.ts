export type CompetitionKind = "individual" | "team";

export type ChampionshipEntry = {
  rank: 1 | 2 | 3;
  /** Explicit rank label, e.g. "Winner" / "Runner-up" or "1st" / "2nd" / "3rd". */
  rankLabel: string;
  /** Exact name as provided in official results. */
  name: string;
  /** Student roll number (controlled by SHOW_STUDENT_ROLL_NUMBERS). */
  rollNumber?: string;
  /** Team members when the entry is a named group (e.g. "Group 7"). */
  members?: string;
  /** Optional academic detail (e.g. department & year for Girls' Chess). */
  detail?: string;
};

export type ChampionshipCompetition = {
  id: string;
  code: string;
  title: string;
  category: "Literary" | "Cultural" | "Board Games" | "Sports";
  kind: CompetitionKind;
  entries: ChampionshipEntry[];
};

/**
 * Single toggle to show or hide student roll numbers on the public results page.
 * Default: true (matches official results provided).
 */
export const SHOW_STUDENT_ROLL_NUMBERS = true;

export const CHAMPIONSHIP_COMPETITIONS: ChampionshipCompetition[] = [
  {
    id: "debate",
    code: "A",
    title: "Debate",
    category: "Literary",
    kind: "individual",
    entries: [
      { rank: 1, rankLabel: "1st", name: "Ashutosh Kumar Jha", rollNumber: "25261" },
      { rank: 2, rankLabel: "2nd", name: "Kanishka", rollNumber: "26658" },
      { rank: 3, rankLabel: "3rd", name: "Siddhi Priya", rollNumber: "25102108052" },
    ],
  },
  {
    id: "dumb-charades",
    code: "B",
    title: "Dumb Charades",
    category: "Cultural",
    kind: "team",
    entries: [
      {
        rank: 1,
        rankLabel: "1st",
        name: "Akshat Anand & Bishakha Mukherjee",
      },
      {
        rank: 2,
        rankLabel: "2nd",
        name: "Khushi Kumari & Manya Anand",
      },
      {
        rank: 3,
        rankLabel: "3rd",
        name: "Harshul Kumar & Aditya Kumar",
      },
    ],
  },
  {
    id: "girls-chess-2026",
    code: "C",
    title: "Girls' Chess Tournament 2026",
    category: "Board Games",
    kind: "individual",
    entries: [
      {
        rank: 1,
        rankLabel: "Winner",
        name: "Priya Kumari",
        rollNumber: "261031",
        detail: "Civil Engineering · 1st Year",
      },
      {
        rank: 2,
        rankLabel: "Runner-up",
        name: "Pallavi Priya",
        rollNumber: "25105108027",
        detail: "Computer Science & Engineering · 2nd Year",
      },
    ],
  },
  {
    id: "quiz",
    code: "D",
    title: "Quiz (Group of 2)",
    category: "Literary",
    kind: "team",
    entries: [
      { rank: 1, rankLabel: "1st", name: "Utkarsh Kumar & Aditya Prakash" },
      { rank: 2, rankLabel: "2nd", name: "Kafil Ahmad & Md. Saif Hassan" },
      { rank: 3, rankLabel: "3rd", name: "Harshul Kumar & Aditya Kumar" },
    ],
  },
  {
    id: "group-discussion",
    code: "E",
    title: "Group Discussion",
    category: "Literary",
    kind: "individual",
    entries: [
      { rank: 1, rankLabel: "1st", name: "Siddhi Priya", rollNumber: "25102108052" },
      { rank: 2, rankLabel: "2nd", name: "Kanishka Singh", rollNumber: "26658" },
      { rank: 3, rankLabel: "3rd", name: "Shivani Roy", rollNumber: "26560" },
    ],
  },
  {
    id: "extempore",
    code: "F",
    title: "Extempore",
    category: "Literary",
    kind: "individual",
    entries: [
      { rank: 1, rankLabel: "1st", name: "Satyam Kumar Singh", rollNumber: "26646" },
      { rank: 2, rankLabel: "2nd", name: "Yashshavi", rollNumber: "25101108113" },
      { rank: 3, rankLabel: "3rd", name: "Ashutosh Jha", rollNumber: "25261" },
    ],
  },
  {
    id: "girls-kabaddi-2y-vs-1y",
    code: "G",
    title: "Girls' Kabaddi — 2nd Year vs 1st Year",
    category: "Sports",
    kind: "team",
    entries: [
      { rank: 1, rankLabel: "Winner", name: "2nd Year (Girls)" },
      { rank: 2, rankLabel: "Runner-up", name: "1st Year (Girls)" },
    ],
  },
  {
    id: "boys-kabaddi-4y-vs-1y",
    code: "H",
    title: "Boys' Kabaddi — 4th Year vs 1st Year",
    category: "Sports",
    kind: "team",
    entries: [
      { rank: 1, rankLabel: "Winner", name: "4th Year (Boys)" },
      { rank: 2, rankLabel: "Runner-up", name: "1st Year (Boys)" },
    ],
  },
  {
    id: "boys-kabaddi-2y-vs-3y",
    code: "I",
    title: "Boys' Kabaddi — 2nd Year vs 3rd Year",
    category: "Sports",
    kind: "team",
    entries: [
      { rank: 1, rankLabel: "Winner", name: "2nd Year (Boys)" },
      { rank: 2, rankLabel: "Runner-up", name: "3rd Year (Boys)" },
    ],
  },
  {
    id: "cricket-4y-vs-1y",
    code: "J",
    title: "Cricket — 4th Year vs 1st Year",
    category: "Sports",
    kind: "team",
    entries: [
      { rank: 1, rankLabel: "Winner", name: "4th Year" },
      { rank: 2, rankLabel: "Runner-up", name: "1st Year" },
    ],
  },
];
