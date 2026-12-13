# SrmaLingua

[![CI](https://github.com/marek-srajer/srmalingua/actions/workflows/ci.yml/badge.svg)](https://github.com/marek-srajer/srmalingua/actions/workflows/ci.yml)

**Live app: [www.srma.cz](https://www.srma.cz)**

SrmaLingua is a free, ad-free web app that teaches Czech speakers **German, English and Spanish** from A1 to C1. Learners build sentences from word tiles instead of typing, so it works well on phones and for children. I designed, built and run it alone: frontend, backend, content tooling, tests and deployment.

> The app's UI and course content are in Czech, and so are most code comments and commit-era docs (`docs/superpowers/`).

## Features

- **Three courses** (German, English, Spanish), each with five CEFR sections (A1–C1) and 2,000+ core words per language.
- **Sentence building**: arrange tiles into a correct sentence. Distractor tiles target typical mistakes (wrong verb form, wrong article, wrong word order).
- **Spaced repetition** of vocabulary (Leitner boxes, review intervals 1/3/7/14/30 days) and a personal "mistake book".
- **Curated story levels** based on public-domain literature, plus **endless generated levels** built by a rule-based sentence generator.
- **Social**: friends, leaderboards (XP and streak, per course or overall), challenges, invites and guilds.
- **School tools**: live classroom quizzes (joinable by code, no account needed), school classes with assignments and CSV export, printable worksheets.
- **Child profiles**: a parent can add up to five child profiles with a PIN login and a separate kids' mode.
- **PWA**: installable, service worker with offline fallback.
- **Privacy first**: no third-party scripts or trackers, anonymous aggregate stats only, GDPR data export and full account deletion.

## Architecture

```mermaid
flowchart LR
  subgraph Browser
    UI["React 18 + TypeScript<br/>(app/*.tsx + kurzy/*.tsx)"]
    SW["Service worker<br/>(public/sw.js)"]
  end
  subgraph "Shared hosting (Apache + PHP)"
    API["PHP REST API<br/>(public/api/*.php)"]
    CRON["Cron jobs<br/>reminders, weekly e-mails, backups"]
  end
  DB[("MySQL / MariaDB")]
  SMTP["SMTP"]

  UI -- "fetch JSON<br/>session cookie + CSRF header" --> API
  SW -. "caches static assets" .- UI
  API --> DB
  CRON --> DB
  CRON --> SMTP
  API --> SMTP
```

| Layer | Details |
|---|---|
| Frontend | React 18 (self-hosted UMD build) written in TypeScript, ~45 feature files in `app/` concatenated in order by the build. Course data per language in `kurzy/<id>.tsx`, loaded as a separate script. Pre-generated Tailwind CSS, remapped to the app palette by `tools/retheme.py`. |
| Build | `build-production.py` compiles TSX with TypeScript 6.0.3, content-hashes the bundles, generates a ~15 kB `index.html`, a CSP-safe `boot.js`, 30 static SEO pages (`seo-pages.js`) and the deployable `dist/`. |
| Backend | Plain PHP (no framework) + PDO. One endpoint file per area: `auth`, `progress`, `social`, `guilds`, `quiz`, `classes`, `kids`, `content`, `stats`, `cron`, … Tables are created/migrated on first use. |
| Security | PHP sessions with `password_hash()`, CSRF check (custom header + Origin) on every POST, strict CSP (`script-src 'self'`, no `unsafe-inline` / `unsafe-eval`), HSTS, rate limits stored in the database, audit log of security events. |
| Ops | Cron jobs for reminder and weekly parent e-mails, daily DB backups; weekly backups are sent only S/MIME-encrypted. Deployment over FTPS with SHA-256 verification of every uploaded file. |

Also in the repository:

- `provoz/` – internal operations dashboard (uptime watcher, numbers, reports inbox).
- `planovac/` – a separate small app for scheduling short videos to social networks.

## Technical highlights

**Password reset that does not reveal accounts.** `auth.php?action=reset_request` returns the same response whether the e-mail exists or not; the 6-digit code is generated server-side, stored only as a hash in the session, valid for 10 minutes with at most 5 attempts. Attempts are first written to the database and then counted, so parallel requests cannot bypass the limit. Changing the password invalidates sessions on other devices (the session carries a password fingerprint).

**Server-authoritative progress.** The client never decides what counts. `progress.php` caps XP per day, advances a streak at most once per day per course (guard stored in `data._guard`), uses the Europe/Prague calendar day on both client and server, and leaderboard values are computed on the server from stored progress (`srma_board_value`, `srma_course_stats`), not sent by the client.

**Account deletion including linked data.** `auth.php?action=delete_account` (password confirmation required) deletes the user and their child profiles in a transaction, then removes friendships, challenges, invites, guild membership, school class membership and supporter records, and anonymises the user's bug reports instead of deleting them. A full JSON export (`action=export`) is available beforehand.

**Rule-based sentence generator.** Endless levels (`buildGeneratedLesson` in `kurzy/de.tsx`) are produced from grammar patterns (perfect tense, passive, Konjunktiv II, relative clauses, …) for the section's CEFR level. The generator inflects German articles/adjectives and the Czech translation (gender, case, past-tense agreement), picks distractors that are close but wrong, and de-duplicates sentences across the whole section. Generated levels are not stored; they are rebuilt deterministically from the level id.

## Running locally

Requirements: Python 3, Node.js, TypeScript **6.0.3** (other versions produce a slightly different bundle), PHP 8 for the backend and tests.

```bash
npm install -g typescript@6.0.3
python3 build-production.py      # → app.js, kurzy/*.js, index.html and dist/
```

`dist/` is exactly what is deployed to the web root. To run it with the backend, serve `dist/` with PHP and create `dist/api/config.php` from the template `public/api/config.php` (MySQL/MariaDB credentials). Real configuration files (`api/config.php`, `api/mail-config.php`) are git-ignored and exist only on the server.

## Tests

```bash
# once: test dependencies in /opt/npm-tools
sudo mkdir -p /opt/npm-tools && sudo chown "$USER" /opt/npm-tools
cd /opt/npm-tools && npm install typescript@6.0.3 puppeteer && cd -
(cd testy && npm install --no-save react@19.2.8)

bash testy/run-all.sh "$PWD"
```

`testy/run-all.sh` builds the app, type-checks each course bundle, lints all PHP files, runs PHP unit tests and ~140 end-to-end tests in headless Chrome (Puppeteer) against the built app with the production CSP header. API tests run against the real PHP endpoints on a local PHP server with an SQLite stand-in for the database (`testy/qt/api/db.php`). The full run takes over 10 minutes and needs port 8765 free. See `testy/README.md`.

The same suite runs on every push in [GitHub Actions](.github/workflows/ci.yml).

## License

All rights reserved – see [LICENSE](LICENSE). The code is public for portfolio review only.
