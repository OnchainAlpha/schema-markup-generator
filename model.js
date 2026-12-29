function pageUrl(raw) {
  const s = String(raw ?? "").trim();
  if (!/^https?:\/\/[^/]/i.test(s) || /[\s\\\u0000-\u001f]/.test(s)) return "";
  try {
    const u = new URL(s);
    if (u.username || u.password || s.includes("#") || u.href.length >= 2048) return "";
    return u.href;
  } catch {
    return "";
  }
}
function calculate(title, author, kind, raw, date = "") {
  const url = pageUrl(raw);
  const fail = (status) => ({ metric: "Check input", text: "", status });
  if (!title.trim() || !author.trim() || !url || !["Person", "Organization"].includes(kind))
    return fail("Check the headline, author and article URL.");
  if (
    date &&
    (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date)
  )
    return fail("Use a valid publication date.");
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title.trim(),
    author: { "@type": kind, name: author.trim() },
    url,
  };
  if (date) data.datePublished = date;
  const text = JSON.stringify(data, null, 2).replace(/</g, "\\u003c");
  return { data, text, metric: "Article", status: kind + " author · " + (date || "Date omitted") };
}
if (typeof module !== "undefined") module.exports = { calculate };
