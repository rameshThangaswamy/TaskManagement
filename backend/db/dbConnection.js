import mongoose from "mongoose";

const dbconnection = async() => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log(`Mongo DB connected successfully! ok`)
    } catch (error) {
        console.log(`Error Connecting MongoDB : ${error}`)
        process.exit(1)
    }
}

export default dbconnection;