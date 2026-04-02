import mongoose from "mongoose";
import { config } from "./index";

export async function connectDb() {
   try {
      const dbUri = config.db.uri;
      await mongoose.connect(dbUri);
      console.log("DB connnected successfully")
   } catch (error) {
      throw error;
   }
}
