import mongoose from "mongoose";

const MONGO_URL = "mongodb+srv://mayankmehta1327:AwYpntawIBqjSjD9@cluster0.qwroo.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// conncet function to mongodb

const connectDB = async () => {
    try { 
        await mongoose.connect(MONGO_URL,{
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("Mongoose atlas connected succesfully");
    } catch (error) {
        console.log("Mongoose atlas connection error", error);
    }
}

export default connectDB;

