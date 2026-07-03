const DEFAULT_CLIENT_ORIGINS = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5175",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:5174",
  "http://127.0.0.1:5175"
];

function configuredOrigins() {
  return (process.env.CLIENT_URL || DEFAULT_CLIENT_ORIGINS.join(","))
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function isAllowedLocalDevOrigin(origin) {
  return /^http:\/\/(localhost|127\.0\.0\.1):51\d{2}$/.test(origin);
}

function corsOrigin(origin, callback) {
  if (!origin) {
    return callback(null, true);
  }

  const allowed = configuredOrigins();
  if (allowed.includes(origin) || isAllowedLocalDevOrigin(origin)) {
    return callback(null, true);
  }

  return callback(new Error(`CORS blocked origin: ${origin}`));
}

const corsOptions = {
  origin: corsOrigin,
  credentials: true
};

module.exports = { corsOptions };
