const { Pool } = require('pg');
const { pgUri } = require('../config');

const pool = new Pool({ connectionString: pgUri });

exports.executeSQL = async (sql, schema = 'public') => {
  const client = await pool.connect();
  try {
    await client.query(`SET search_path TO public`);
    const result = await client.query(sql);
    return { rows: result.rows, fields: result.fields.map(f => f.name) };
  } finally {
    client.release();
  }
};
