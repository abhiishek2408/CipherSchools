const axios = require('axios');
const { llmApiKey, llmApiUrl } = require('../config');

exports.getLLMHint = async (question, sql) => {
  const prompt = `You are a helpful SQL tutor. The student is working on this question:\n"${question}"\nTheir current SQL attempt is:\n${sql}\nGive a helpful hint (not the answer) to guide them.`;
  const response = await axios.post(
    llmApiUrl,
    {
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 80,
      temperature: 0.7,
    },
    {
      headers: { Authorization: `Bearer ${llmApiKey}` },
    }
  );
  return response.data.choices[0].message.content.trim();
};
