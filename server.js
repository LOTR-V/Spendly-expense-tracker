require("dotenv").config();

const app = require("./app.js");
const connectDB = require("./config/db");

const startServer = async () => {
    try {
        await connectDB(process.env.MONGODB_URI);

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Application startup failed:", error.message);
        process.exit(1);
    }
};

startServer();

