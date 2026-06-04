exports.up = async function up(knex) {
  await knex.schema.createTable("accounts", (table) => {
    table.increments("id").primary();
    table.string("slug").notNullable().unique();
    table.string("name").notNullable();
    table.string("industry").notNullable();
    table.timestamps(true, true);
  });

  await knex.schema.createTable("contacts", (table) => {
    table.increments("id").primary();
    table
      .integer("account_id")
      .notNullable()
      .references("id")
      .inTable("accounts")
      .onDelete("CASCADE");
    table.string("email").notNullable().unique();
    table.string("name").notNullable();
    table.string("role").notNullable();
    table.timestamps(true, true);
  });

  await knex.schema.createTable("pipeline_stages", (table) => {
    table.increments("id").primary();
    table.string("key").notNullable().unique();
    table.string("name").notNullable();
    table.integer("position").notNullable().unique();
    table.timestamps(true, true);
  });

  await knex.schema.createTable("deals", (table) => {
    table.increments("id").primary();
    table
      .integer("account_id")
      .notNullable()
      .references("id")
      .inTable("accounts")
      .onDelete("CASCADE");
    table
      .integer("contact_id")
      .notNullable()
      .references("id")
      .inTable("contacts")
      .onDelete("CASCADE");
    table
      .integer("stage_id")
      .notNullable()
      .references("id")
      .inTable("pipeline_stages")
      .onDelete("RESTRICT");
    table.string("slug").notNullable().unique();
    table.string("name").notNullable();
    table.integer("value_cents").notNullable();
    table.date("close_date").notNullable();
    table.timestamps(true, true);
  });
};

exports.down = async function down(knex) {
  await knex.schema.dropTableIfExists("deals");
  await knex.schema.dropTableIfExists("pipeline_stages");
  await knex.schema.dropTableIfExists("contacts");
  await knex.schema.dropTableIfExists("accounts");
};
