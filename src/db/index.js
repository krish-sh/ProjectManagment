import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to mongoDB");
  } catch (error) {
    console.error("❌ Error in DB", error);
    process.exit(1);
  }
};

export default connectDB;
