import mongoose from "mongoose";
import { DB_URI, NODE_ENV } from "../config/env.js";

if (!DB_URI) 
{
    throw new error ("Please define the MONGODB_URI environment variable inside .env.<development/production>.local file");
}

const connectToDatabase = async () => 
{
    try {
        await mongoose.connect(DB_URI);

        console.log (`Connected to MongoDB Database in ${NODE_ENV} mode`);

    } catch (error) {
        console.error ('Error connecting to database:', error);

        process.exit(1); // 1 mean failure
    }
}

export default connectToDatabase;