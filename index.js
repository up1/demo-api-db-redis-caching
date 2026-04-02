const express = require("express");
const { Pool } = require("pg");
const { createClient } = require("redis");

const app = express();
const port = 3000;

const pool = new Pool({
  host: process.env.PG_HOST || "localhost",
  port: parseInt(process.env.PG_PORT || "5432"),
  user: process.env.PG_USER || "postgres",
  password: process.env.PG_PASSWORD || "postgres",
  database: process.env.PG_DATABASE || "employees_db",
});

const redisClient = createClient({
  url: `redis://${process.env.REDIS_HOST || "localhost"}:${process.env.REDIS_PORT || "6379"}`,
});

redisClient.on("error", (err) => console.error("Redis error:", err));

async function start() {
  await redisClient.connect();
  console.log("Connected to Redis");

  app.get("/employee/:id", async (req, res) => {
    const { id } = req.params;
    const cacheKey = `employee:${id}`;

    try {
      // 1. Check Redis cache
      const cached = await redisClient.get(cacheKey);
      if (cached) {
        console.log(`Cache hit for employee ${id}`);
        return res.json(JSON.parse(cached));
      }

      // 2. Query Postgres
      console.log(`Cache miss for employee ${id}`);

      // Slow down the query to simulate a real-world scenario
      await new Promise((resolve) => setTimeout(resolve, 100)); // Simulate 100ms delay

      const result = await pool.query(
        "SELECT id, name, position, department, salary FROM employees WHERE id = $1",
        [id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ error: "Employee not found" });
      }

      const employee = result.rows[0];

      // 3. Store in cache (TTL 60 seconds)
      await redisClient.set(cacheKey, JSON.stringify(employee), { EX: 60 });

      return res.json(employee);
    } catch (err) {
      console.error("Error:", err);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.listen(port, () => {
    console.log(`API server listening on port ${port}`);
  });
}

start();
