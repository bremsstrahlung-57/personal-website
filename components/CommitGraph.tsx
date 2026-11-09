import { getLastPush } from "@/lib/github";
import { GraphTooltip } from "./GraphTooltip";
import { TimeAgo } from "./TimeAgo";

const USERNAME = "bremsstrahlung-57";
const API = `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`;

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

const LEVEL_BG: Record<Day["level"], string> = {
  0: "color-mix(in srgb, var(--gb-line) 55%, transparent)",
  1: "color-mix(in srgb, var(--gb-accent) 30%, transparent)",
  2: "color-mix(in srgb, var(--gb-accent) 55%, transparent)",
  3: "color-mix(in srgb, var(--gb-accent) 80%, transparent)",
  4: "var(--gb-accent)",
};

const dayFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

async function getContributions(): Promise<{
  days: Day[];
  total: number;
} | null> {
  try {
    const res = await fetch(API, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const data = await res.json();
    return {
      days: data.contributions as Day[],
      total: data.total?.lastYear ?? 0,
    };
  } catch {
    return null;
  }
}

export default async function CommitGraph() {
  const [data, lastPush] = await Promise.all([
    getContributions(),
    getLastPush(),
  ]);
  if (!data) return null;

  // Pad the front so the first column starts on Sunday.
  const first = new Date(`${data.days[0].date}T00:00:00Z`).getUTCDay();
  const cells: (Day | null)[] = [
    ...Array<null>(first).fill(null),
    ...data.days,
  ];
  const weeks: (Day | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  const labels: string[] = weeks.map(() => "");
  let lastMonth = -1;
  let lastIndex = -10;
  weeks.forEach((week, i) => {
    const day = week.find(Boolean);
    if (!day) return;
    const month = new Date(`${day.date}T00:00:00Z`).getUTCMonth();
    if (month === lastMonth) return;
    lastMonth = month;
    // fixed: a month label needs ~3 columns; drop the previous one if it would overlap
    if (i - lastIndex < 3) labels[lastIndex] = "";
    labels[i] = MONTHS[month];
    lastIndex = i;
  });
  const columns = `repeat(${weeks.length}, minmax(0, 1fr))`;

  return (
    <section className="pt-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="w-fit border-b-2 border-dashed border-accent text-2xl font-bold">
          Commits
        </h2>
        <a
          href={`https://github.com/${USERNAME}`}
          className="link-dashed w-fit text-sm text-muted"
        >
          {data.total} contributions in the last year →
        </a>
      </div>
      {lastPush ? (
        <p className="pt-2 text-xs text-muted">
          last push: <TimeAgo iso={lastPush} />
        </p>
      ) : null}

      <GraphTooltip>
        <div className="flex flex-row-reverse overflow-x-auto pb-1 pt-4">
          <div className="flex w-full min-w-[640px] flex-col gap-1">
            <div
              className="grid gap-[3px] text-[10px] leading-3 text-faint"
              style={{ gridTemplateColumns: columns }}
            >
              {labels.map((label, i) => (
                <span key={i} className="whitespace-nowrap">
                  {label}
                </span>
              ))}
            </div>
            <div
              className="grid gap-[3px]"
              style={{ gridTemplateColumns: columns }}
            >
              {weeks.map((week, w) => (
                <div key={w} className="flex flex-col gap-[3px]">
                  {week.map((day, d) =>
                    day ? (
                      <div
                        key={d}
                        data-tip={`${day.count} contribution${day.count === 1 ? "" : "s"} · ${dayFormatter.format(new Date(`${day.date}T00:00:00Z`))}`}
                        className="aspect-square w-full rounded-[2px]"
                        style={{ backgroundColor: LEVEL_BG[day.level] }}
                      />
                    ) : (
                      <div key={d} className="aspect-square w-full" />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </GraphTooltip>

      <div className="flex items-center gap-1 pt-3 text-[10px] text-faint">
        <span>less</span>
        {([0, 1, 2, 3, 4] as const).map((l) => (
          <div
            key={l}
            className="h-3 w-3 rounded-[2px]"
            style={{ backgroundColor: LEVEL_BG[l] }}
          />
        ))}
        <span>more</span>
      </div>
    </section>
  );
}
