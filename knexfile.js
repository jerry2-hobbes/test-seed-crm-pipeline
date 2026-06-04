require("dotenv").config();

const connection = process.env.DATABASE_URL;

if (!connection) {
  throw new Error("DATABASE_URL is required");
}

module.exports = {
  client: "pg",
  connection,
  migrations: {
    directory: "./migrations"
  },
  seeds: {
    directory: "./seeds"
  }
};
