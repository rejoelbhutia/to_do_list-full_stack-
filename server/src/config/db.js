import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();
console.log(process.env.MONGODB_URL);


const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("Database connected");
        
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

export default connectDb;