const redisClient = require("../config/redis");

const cache = (duration = 300) => {
  return async (req, res, next) => {
    // Only cache GET requests
    if (req.method !== "GET") {
      return next();
    }

    const key = `cache:${req.originalUrl}`;

    try {
      const cachedResponse = await redisClient.get(key);

      if (cachedResponse) {
        console.log("Cache HIT:", key);
        return res.json({
          fromCache: true,
          data: JSON.parse(cachedResponse),
        });
      }

      console.log("Cache MISS:", key);

      // Store original res.json
      const originalJson = res.json.bind(res);

      // Override res.json to cache response
      res.json = (body) => {
        redisClient
          .setEx(key, duration, JSON.stringify(body))
          .catch((err) => console.error("Cache set error:", err));

        return originalJson({
          fromCache: false,
          data: body,
        });
      };

      next();
    } catch (err) {
      console.error("Cache middleware error:", err);
      next();
    }
  };
};

// Helper function to clear cache
const clearCache = async (pattern = "*") => {
  try {
    const keys = await redisClient.keys(`cache:${pattern}`);
    if (keys.length > 0) {
      await redisClient.del(keys);
      return { success: true, count: keys.length, keys };
    }
    return { success: true, count: 0, keys: [] };
  } catch (err) {
    throw new Error(`Cache clear error: ${err.message}`);
  }
};

module.exports = { cache, clearCache };
