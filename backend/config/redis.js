import { createClient } from "redis";

let redisClient = null;

const connectRedis = async () => {
  try {
    redisClient = createClient({
      url: process.env.REDIS_URL || "redis://localhost:6379",
    });

    redisClient.on("error", (err) => {
      console.log("Redis not available, continuing without cache");
    });

    await redisClient.connect();

    console.log("Redis connected successfully");
  } catch (error) {
    console.log("Redis disabled");
  }
};

export { redisClient, connectRedis };
