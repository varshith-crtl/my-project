import mongoose from "mongoose";

type ConnectionObject = {
  isConnected?: number;
};

const connection: ConnectionObject = {};

async function dbConnect(): Promise<void> {
  if (connection.isConnected === 1) {
    console.log("Already connected to database");
    return;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("Please define the MONGODB_URI environment variable");
  }

  if (mongoose.connection.readyState === 1) {
    connection.isConnected = 1;
    console.log("Using existing database connection");
    return;
  }

  try {
    const db = await mongoose.connect(uri);
    connection.isConnected = db.connections[0].readyState;
    console.log("Database connection successful");
  } catch (error) {
    console.error("Database connection failed", error);
    throw error;
  }
}

export default dbConnect;
