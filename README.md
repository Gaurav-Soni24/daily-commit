# daily-commit

A public work log. One Markdown file a day about what I built, what I learned and what broke.

I'm a full stack developer (React, Next.js, Node.js). This repo keeps me honest about showing up every day: DSA practice, side projects, system design notes, small experiments and the job hunt itself.

## How it's organised

```
logs/
  2026/
    11/
      29.md      <- one file per day
templates/
  daily.md       <- the template every day starts from
scripts/
  new-day.mjs    <- creates today's file from the template
```

## Start a new day

```bash
node scripts/new-day.mjs
```

This creates `logs/YYYY/MM/DD.md` for today (it never overwrites an existing file). Fill it in, then:

```bash
git add . && git commit -m "log: YYYY-MM-DD" && git push
```

## Rules I follow

- One real entry per day. No empty commits.
- Write what actually happened, including the parts that did not work.
- Keep it public-safe: no client code, credentials or private company details.

## Links

- Portfolio: [gauravsoni.space](https://gauravsoni.space)
- LinkedIn: [linkedin.com/in/gauravsoni24](https://www.linkedin.com/in/gauravsoni24)
- LeetCode: [leetcode.com/u/_gauravsoni_11](https://leetcode.com/u/_gauravsoni_11/)
