// Open jobs, straight from the official public job boards of the companies. Cached for 30 minutes.
const BOARDS = require('../lib/boards');
const URLS = { g: n => `https://boards-api.greenhouse.io/v1/boards/${n}/jobs`, a: n => `https://api.ashbyhq.com/posting-api/job-board/${n}?includeCompensation=true`, l: n => `https://api.lever.co/v0/postings/${n}?mode=json` };
const day = d => { const t = new Date(d || 0); return isNaN(t) || !d ? '' : t.toISOString().slice(0, 10) };
const cut = (s, n) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, n);
const READ = {
  g: j => (j.jobs || []).map(o => [o.title, o.location && o.location.name, o.first_published || o.updated_at, o.absolute_url, '']),
  a: j => (j.jobs || []).filter(o => o.isListed !== false).map(o => [o.title, [o.location, ...(o.secondaryLocations || []).map(s => s.location)].filter(Boolean).join(', ') + (o.isRemote ? ', Remote' : ''), o.publishedAt, o.jobUrl, (o.compensation && (o.compensation.scrapeableCompensationSalarySummary || o.compensation.compensationTierSummary)) || '']),
  l: j => (Array.isArray(j) ? j : []).map(o => [o.text, [(o.categories || {}).location, o.workplaceType == 'remote' ? 'Remote' : ''].filter(Boolean).join(', '), o.createdAt, o.hostedUrl, o.salaryRange && o.salaryRange.min ? `${o.salaryRange.currency || ''} ${Math.round(o.salaryRange.min / 1000)}K to ${Math.round(o.salaryRange.max / 1000)}K` : ''])
};
async function one([s, n, name]) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 7000);
  try {
    const r = await fetch(URLS[s](n), { signal: c.signal, headers: { accept: 'application/json' } });
    if (!r.ok) return [];
    return READ[s](await r.json()).filter(o => o[0] && /^https:\/\//.test(o[3] || '')).map(o => [name, cut(o[0], 120), cut(o[1], 90), day(o[2]), o[3], cut(o[4], 60)]);
  } catch (e) { return [] } finally { clearTimeout(t) }
}
module.exports = async (req, res) => {
  const L = (await Promise.all(BOARDS.map(one))).filter(b => b.length);
  // newest first, up to 150 from one company so that big ones do not push out the rest
  const jobs = L.flatMap(b => b.sort((a, c) => c[3].localeCompare(a[3])).slice(0, 150)).sort((a, b) => b[3].localeCompare(a[3]));
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', jobs.length ? 'public, s-maxage=1800, stale-while-revalidate=86400' : 'no-store');
  res.end(JSON.stringify({ at: new Date().toISOString(), total: L.reduce((n, b) => n + b.length, 0), jobs }));
};
module.exports.READ = READ;
