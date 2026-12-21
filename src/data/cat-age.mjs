// Birthdays are known to month precision only; age is approximate.
export function catAge(birthMonth, now = new Date()) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(birthMonth ?? "")) return "待補";
  const [year, month] = birthMonth.split("-").map(Number);
  const local = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Taipei", year: "numeric", month: "numeric" }).formatToParts(now);
  const currentYear = Number(local.find(part => part.type === "year").value);
  const currentMonth = Number(local.find(part => part.type === "month").value);
  const months = (currentYear - year) * 12 + currentMonth - month;
  if (months < 0) return "待確認";
  return `約 ${Math.floor(months / 12)} 歲${months % 12 ? ` ${months % 12} 個月` : ""}`;
}
