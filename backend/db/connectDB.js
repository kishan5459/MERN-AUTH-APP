import mongoose from "mongoose";

export const connnectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_LOCAL, { dbName: "auth-aap" });
    console.log("MongoDB Connected : ", conn.connection.host);
  } catch (error) {
    console.log("Error connection to MongoDB : ", error.message);
  }
};
