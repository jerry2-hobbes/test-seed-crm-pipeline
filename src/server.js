require("dotenv").config();

const express = require("express");
const knexConfig = require("../knexfile");
const knex = require("knex")(knexConfig);

const app = express();
const port = Number(process.env.PORT || 3000);

app.get("/health", (_req, res) => {
  res.type("text/plain").send("ok");
});

app.get("/pipeline", async (_req, res, next) => {
  try {
    const stages = await knex("pipeline_stages")
      .select("id", "key", "name", "position")
      .orderBy("position", "asc");

    const deals = await knex("deals")
      .join("accounts", "deals.account_id", "accounts.id")
      .join("contacts", "deals.contact_id", "contacts.id")
      .join("pipeline_stages", "deals.stage_id", "pipeline_stages.id")
      .select(
        "deals.id",
        "deals.slug",
        "deals.name",
        "deals.value_cents",
        "deals.close_date",
        "pipeline_stages.key as stage_key",
        "accounts.name as account_name",
        "contacts.name as contact_name"
      )
      .orderBy([{ column: "pipeline_stages.position", order: "asc" }, { column: "deals.close_date", order: "asc" }]);

    const lanes = stages.map((stage) => ({
      id: stage.id,
      key: stage.key,
      name: stage.name,
      position: stage.position,
      deals: deals
        .filter((deal) => deal.stage_key === stage.key)
        .map((deal) => ({
          id: deal.id,
          slug: deal.slug,
          name: deal.name,
          account: deal.account_name,
          contact: deal.contact_name,
          value_cents: deal.value_cents,
          close_date: deal.close_date
        }))
    }));

    res.json({
      lanes,
      totals: {
        deals: deals.length,
        value_cents: deals.reduce((sum, deal) => sum + deal.value_cents, 0)
      }
    });
  } catch (error) {
    next(error);
  }
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: "internal_error" });
});

const server = app.listen(port, () => {
  console.log(`CRM pipeline listening on ${port}`);
});

process.on("SIGTERM", async () => {
  await knex.destroy();
  server.close(() => process.exit(0));
});
