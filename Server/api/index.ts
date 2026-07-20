import dotenv from "dotenv";
dotenv.config();

import app from "../src/app";
import { connectDB } from "../src/config/db";
import { connectRedis } from "../src/config/redis";

let initialized = false;

async function initialize() {
  if (initialized) return;

  await connectDB();
  await connectRedis();

  initialized = true;
}

export default async function handler(req: any, res: any) {
  await initialize();
  return app(req, res);
}