const { executeSQL } = require('../services/pgService');
const { sanitizeSQL } = require('../utils/sanitizeSQL');

exports.executeQuery = async (req, res) => {
  const { sql, schema } = req.body;
  if (!sanitizeSQL(sql)) {
    return res.status(400).json({ error: 'Unsafe SQL detected.' });
  }
  try {
    const result = await executeSQL(sql, schema);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
