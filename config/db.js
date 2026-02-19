import mangoos from "mangoose";

export const connectDB = async () => {
    try {
        await mangoos.connect("mongodb+srv://vjudbhav_db_user:Udbhav@2006@playing-card-api.pmqlx47.mongodb.net/?appName=playing-card-api");
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error.message);
        process.exit(1);
    }
};