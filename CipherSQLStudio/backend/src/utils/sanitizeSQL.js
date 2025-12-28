exports.sanitizeSQL = (sql) => {
  const forbidden = /drop\s|delete\s|update\s|alter\s|insert\s|create\s|grant\s|revoke\s|truncate\s/i;
  return !forbidden.test(sql);
};
