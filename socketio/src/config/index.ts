import { configDotenv } from "dotenv";

configDotenv();

const config = {
  host: process.env.HOST || process.env.host || "0.0.0.0",
  port: parseInt(process.env.PORT || process.env.port || "3000", 10),
  clientUrl: process.env.CLIENT_URL || "http://localhost:4000",
  nodeEnv: process.env.NODE_ENV || "development",
};

export default config;
