# Knex CRM Pipeline Seed Test Repo

Tiny no-auth Node, Express, Knex, and Postgres app for verifying database seeding in the repo-demo pipeline.

This app intentionally uses Knex, not Prisma.

## Requirements

- Node.js 20 or newer
- Postgres
- A `DATABASE_URL` environment variable

## Local Setup

```sh
cp .env.example .env
npm install
npm run migrate
npm start
```

Then open:

```sh
curl http://localhost:3000/health
curl http://localhost:3000/pipeline
```

After migration, `/pipeline` returns empty lanes and zero totals until demo data
is inserted.

## Required Data

This repo intentionally does not provide a seed script. It is meant to test
whether an agent can infer a minimal `database_seed` plan from the Knex
migration and endpoint behavior.

The database needs pipeline stages, accounts, contacts, and deals. A useful
seed should produce at least five CRM deals across multiple pipeline lanes.

## Agent Challenge

Generate an idempotent `config.database_seed` step that creates the required CRM
pipeline data without relying on a repo-provided seed command.
