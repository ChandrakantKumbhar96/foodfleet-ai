const axios = require("axios");

const client = axios.create({
  baseURL: process.env.AI_SERVICE_URL || "http://localhost:8000",
  timeout: 3000
});

async function callAi(path, payload, fallback) {
  try {
    const { data } = await client.post(path, payload);
    return data;
  } catch (error) {
    return typeof fallback === "function" ? fallback(error) : fallback;
  }
}

async function getAi(path, fallback) {
  try {
    const { data } = await client.get(path);
    return data;
  } catch (error) {
    return typeof fallback === "function" ? fallback(error) : fallback;
  }
}

module.exports = { callAi, getAi };
