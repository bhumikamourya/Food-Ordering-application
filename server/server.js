require("dotenv").config();

const app = require("./app");
const connectDB = require("./src/config/db");

const PORT = Number(process.env.PORT) || 8080;

async function startServer() {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Food API running on port ${PORT}`);
    });
  } catch (error) {
    console.error(`Server startup failed: ${error.message}`);
    process.exit(1);
  }
}

startServer();