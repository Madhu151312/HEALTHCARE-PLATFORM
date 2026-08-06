const pool = require("../config/db");

async function createUser(user) {
  const query = `
    INSERT INTO users
    (full_name,email,password,role)
    VALUES($1,$2,$3,$4)
    RETURNING id,full_name,email,role,created_at
  `;

  const values = [user.full_name, user.email, user.password, user.role];

  const result = await pool.query(query, values);

  return result.rows[0];
}

async function findUserByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email=$1", [
    email,
  ]);

  return result.rows[0];
}

module.exports = {
  createUser,
  findUserByEmail,
};
