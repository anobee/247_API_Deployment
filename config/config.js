require("dotenv").config();

const config = {
  username: process.env.DB_USER || process.env.DB_USERNAME || "postgres",
  password: process.env.DB_PASS || process.env.DB_PASSWORD || "",
  database: process.env.DB_DATABASE || process.env.DB_NAME || "perpustakaan",
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 5432,
  dialect: process.env.DB_DIALECT || "postgres",
};
const databaseUrlVariable = process.env.DATABASE_URL
  ? "DATABASE_URL"
  : process.env.POSTGRES_URL
    ? "POSTGRES_URL"
    : process.env.POSTGRESS_URL
      ? "POSTGRESS_URL"
      : undefined;
const production = {
  ...config,
  use_env_variable: databaseUrlVariable,
  dialect: "postgres",
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    }
  }
}

module.exports = {
  development: config,
  test: config,
  production: production
};
