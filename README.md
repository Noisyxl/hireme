# hire.me

86 jobs for 2027 with the real pay, how to get in, guides, books, videos and open jobs.

Put this folder on Vercel as it is. No build step.

## What to change

- `H24` in `data.js`: the hour plans of the jobs that can be learned in a day.
- `who.js`: the 8 companies shown for each job when no open job is found on the boards.
- `lib/boards.js`: the companies whose open jobs are shown.

## Open jobs

`api/jobs.js` reads the official public job boards (Greenhouse, Ashby, Lever). No keys. The answer is kept for 30 minutes. A company that does not answer is skipped.

## Pay

US Bureau of Labor Statistics, May 2025 (middle pay, a year = hourly x 2,080, pilots are averages). AI and trading pay: Levels.fyi, with stock or bonus.
