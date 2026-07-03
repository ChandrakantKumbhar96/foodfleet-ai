const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const routes = require("./routes");
const { corsOptions } = require("./config/cors");
const { errorHandler, notFound } = require("./middleware/errorHandler");

function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors(corsOptions));
  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: process.env.NODE_ENV === "test" ? 500 : 200
    })
  );

  if (process.env.NODE_ENV !== "test") {
    app.use(morgan("dev"));
  }

  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "foodfleet-backend",
      timestamp: new Date().toISOString()
    });
  });

  app.use("/api", routes);
  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = createApp;
