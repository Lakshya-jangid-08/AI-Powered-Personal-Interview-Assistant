import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  try {
    // Reuse existing connection if already connected
    if (mongoose.connection.readyState === 1) {
      return;
    }

    const connectionInstance = await mongoose.connect(process.env.MONGODB_URI!);

    console.log(
      `MongoDB Connected successfully`
    );
  } catch (error) {
    console.error("MongoDB Connection Failed:", error);
    throw error; // Rethrow the error to be handled by the caller
  }
};
