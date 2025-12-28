const { getLLMHint } = require('../services/llmService');

exports.getHint = async (req, res) => {
  const { question, sql } = req.body;
  try {
    const hint = await getLLMHint(question, sql);
    res.json({ hint });
  } catch (err) {
    console.error('LLM Hint Error:', err);
    res.status(500).json({ error: 'LLM error', details: err.message });
  }
};
