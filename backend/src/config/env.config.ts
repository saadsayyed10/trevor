import "dotenv/config";

export const envConfig = {
  PORT: process.env.PORT || 5000,
  JWT_SECRET: process.env.JWT_SECRET || "sameoldtreva",
};
