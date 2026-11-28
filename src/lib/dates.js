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
  "Dec"
];

export const parseYM = s => {
  const [y, m] = s.split("-").map(Number);
  return new Date(y, m - 1, 1);
};

export const monthsBetween = (a, b) =>
  (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth();

export const fmtYM = d => `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;

export const durationLabel = months => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr`);
  if (m) parts.push(`${m} mo`);
  return parts.length ? parts.join(" ") : "< 1 mo";
};

const NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
export const roman = n => NUMERALS[n - 1] || String(n);
