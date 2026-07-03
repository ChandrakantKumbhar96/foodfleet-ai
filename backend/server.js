require("dotenv").config();

const http = require("http");
const createApp = require("./src/app");
const connectDB = require("./src/config/db");
const { configureSockets } = require("./src/socket");

const port = process.env.PORT || 5000;

async function start() {
  await connectDB();
  const app = createApp();
  const server = http.createServer(app);
  const io = configureSockets(server);
  app.set("io", io);

  server.listen(port, () => {
    console.log(`FoodFleet backend running on port ${port}`);
  });
}

start().catch((error) => {
  console.error("Failed to start backend", error);
  process.exit(1);
});
