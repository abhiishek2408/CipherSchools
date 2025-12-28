const API_URL = process.env.REACT_APP_API_URL;

export const fetchAssignments = async () => {
  const res = await fetch(`${API_URL}/assignments`);
  return res.json();
};

export const fetchAssignment = async (id) => {
  const res = await fetch(`${API_URL}/assignments/${id}`);
  return res.json();
};

export const executeQuery = async (sql, schema) => {
  const res = await fetch(`${API_URL}/query`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sql, schema }),
  });
  return res.json();
};

export const getHint = async (question, sql) => {
  const res = await fetch(`${API_URL}/hint`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, sql }),
  });
  return res.json();
};
