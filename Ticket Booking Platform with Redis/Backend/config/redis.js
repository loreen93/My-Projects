const redis = require("redis");

const redisClient = redis.createClient({
  url: "redis://localhost:6379",
});

redisClient.on("error", (err) => console.error("Redis Error:", err));
redisClient.on("connect", () => console.log("✓ Redis Connected"));
redisClient.on("ready", () => console.log("✓ Redis Ready"));

(async () => {
  try {
    await redisClient.connect();
  } catch (err) {
    console.error("Failed to connect to Redis:", err.message);
    console.log("Please ensure Redis is running: redis-server");
  }
})();

module.exports = redisClient;
