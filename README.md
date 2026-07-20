# Rafhan Journeys

Life-journey portfolio for **Rafhan Mazaya Fathurrahman** — each project is a scalable chapter with text, images, and video, managed in Payload CMS on PostgreSQL.

## Stack

- **Next.js** 16.2 (App Router) + **React** 19
- **Bun** runtime / package manager
- **Payload CMS** 3 (admin at `/admin`)
- **PostgreSQL** 16
- **Docker Compose** for deploy

## Quick start (local)

Uses **SQLite** by default so you can develop without Docker:

```bash
cp .env.example .env
bun install
bun run dev
# in another terminal:
bun run seed
```

Open [http://localhost:3000](http://localhost:3000) and CMS at [http://localhost:3000/admin](http://localhost:3000/admin).

Default seed admin (change in `.env`):

- Email: `admin@rafhan.dev`
- Password: `ChangeMe123!`

### Local Postgres (optional)

```bash
docker compose -f docker-compose.dev.yml up -d
# set USE_SQLITE=false and DATABASE_URL=postgres://rafhan:rafhan@localhost:5432/rafhan_journeys
```

## Production (Docker + PostgreSQL)

```bash
# Set PAYLOAD_SECRET and NEXT_PUBLIC_SERVER_URL in .env
docker compose up --build -d
```

Then seed against the running Postgres (`USE_SQLITE=false`, `DATABASE_URL` → `localhost:5432`).

## Content model

| Collection / Global | Purpose |
|---------------------|---------|
| **Journeys** | Scalable project chapters (cover image/video, stack, rich-text chapters with media/video) |
| **Media** | Images, video (mp4/webm), PDFs |
| **Site Settings** | Name, hero, about, LinkedIn, contact |
| **Users** | CMS auth |

## Seeded journeys

- Linear Regression (`regresilinear`) — learning tool from this repo’s legacy app
- UNIIC Aquaculture AIoT — Uzbekistan hackathon
- DataQuest DSI — XGBoost scoring
- Petani Pintar — agricultural IoT
- HMTT Telco Leadership

Legacy Next 14 linear-regression source: `legacy/regresilinear-src`.

## Design

Immersive full-bleed hero (cinematic storytelling), horizontal journey rail, Archivo + Space Grotesk. Design system notes: `design-system/wide-wings/MASTER.md` (palette adapted to the landscape reference).
