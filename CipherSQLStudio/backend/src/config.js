require('dotenv').config();

module.exports = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI,
  pgUri: process.env.PG_URI,
  llmApiKey: process.env.LLM_API_KEY,
  llmApiUrl: process.env.LLM_API_URL,
};
