// utils/mongoose.js

import { connect, connection } from "mongoose";

let pendingConnection;

export async function dbConnect() {
  if (connection.readyState === 1) return;

  pendingConnection ??= connect(process.env.MONGODB_URI).finally(() => {
    pendingConnection = undefined;
  });
  await pendingConnection;
}

connection.on("connected", () => console.log("MongoDB connected"));

connection.on("error", (err) => console.error("MongoDB error:", err.message));
