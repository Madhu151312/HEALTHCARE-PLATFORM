const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME,
  user: process.env.DB_USER || process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
});

pool.on("connect", async (client) => {
  const result = await client.query("SELECT current_user");
  console.log("Connected to PostgreSQL as:", result.rows[0].current_user);
});

module.exports = pool;
