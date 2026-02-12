import mongoose from "mongoose";

import { DB_URL } from "../config/serverconfig.js";
console.log(DB_URL);
export default async function connectDB(){
    try {
        console.log(DB_URL);
        await mongoose.connect(DB_URL);
        console.log("Database connected successfully");
    } catch (error) {
        console.error("Database connection failed", error);
    }
};


