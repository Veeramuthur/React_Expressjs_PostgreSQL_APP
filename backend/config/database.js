import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "ecom_user",
  password: process.env.DB_PASSWORD || "ecom_pass",
  database: process.env.DB_NAME || "ecom_db",
  port: process.env.DB_PORT || 5432,
});

pool.on("connect", () => {
  console.log("✅ PostgreSQL connected successfully");
});

pool.on("error", (err) => {
  console.error("❌ PostgreSQL error", err);
  process.exit(1);
});

export default pool;
