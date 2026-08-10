
import mongoose from "mongoose";
import env from "../../shared/config/index.js";

export default async function connectDB() {
    try {

        await mongoose.connect(env.db.mongo_uri)
        console.log("DATABASE CONNECTED")

    } catch (error) {
        console.error("DATABASE FAILED TO CONNECT", error)
        throw error
    }
}