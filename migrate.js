// Migrate data from database to Redis cache
const { Pool } = require("pg");
const { createClient } = require("redis");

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

async function migrate() {
  await redisClient.connect();
  console.log("Connected to Redis");

  try {
    const result = await pool.query("SELECT id, name, position, department, salary FROM employees");
    const employees = result.rows;
    const batchSize = 1000;

    for (let i = 0; i < employees.length; i += batchSize) {
      const batch = employees.slice(i, i + batchSize);
      const pipeline = redisClient.multi();

      for (const emp of batch) {
        pipeline.set(`employee:${emp.id}`, JSON.stringify(emp), { EX: 60 });
      }

      await pipeline.exec();
      console.log(`Cached employees ${i + 1} - ${Math.min(i + batchSize, employees.length)}`);
    }

    console.log(`Migration completed: ${employees.length} employees cached`);
  } catch (err) {
    console.error("Error during migration:", err);
  } finally {
    await redisClient.close();
    await pool.end();
  }
}

migrate();