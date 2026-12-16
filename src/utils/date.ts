/**
 * Datas do site são strings "AAAA-MM" ou "AAAA-MM-DD".
 * O parse é manual (data local) para nunca sofrer o deslocamento de fuso
 * que `new Date("2023-01-01")` causa (meia-noite UTC = dia anterior no Brasil).
 */
export function parseLocalDate(value: string): Date {
  const [year, month = "1", day = "1"] = value.split("-");
  return new Date(Number(year), Number(month) - 1, Number(day));
}

export function getYear(value: string): string {
  return value.slice(0, 4);
}

/** "2023-07" -> "jul de 2023" */
export function formatMonthYear(value: string): string {
  return parseLocalDate(value).toLocaleDateString("pt-BR", {
    month: "short",
    year: "numeric",
  });
}

/** "2023-07", "2026-06" -> "jul de 2023 – jun de 2026"; fim null -> "atual" */
export function formatPeriod(start: string, end: string | null): string {
  return `${formatMonthYear(start)} – ${end ? formatMonthYear(end) : "atual"}`;
}

export function getDuration(start: string, end: string | null): string {
  const startDate = parseLocalDate(start);
  const endDate = end ? parseLocalDate(end) : new Date();
  const totalMonths = Math.max(
    0,
    (endDate.getFullYear() - startDate.getFullYear()) * 12 +
      (endDate.getMonth() - startDate.getMonth()),
  );
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];
  if (years > 0) parts.push(`${years} ano${years > 1 ? "s" : ""}`);
  if (months > 0) parts.push(`${months} ${months > 1 ? "meses" : "mês"}`);
  return parts.join(" ") || "menos de 1 mês";
}

/** "2026-01-15" -> "15 de janeiro de 2026" */
export function formatFullDate(value: string): string {
  return parseLocalDate(value).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** "2026-01-15" -> "janeiro de 2026" */
export function getMonthAndYear(value: string): string {
  return parseLocalDate(value).toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });
}
