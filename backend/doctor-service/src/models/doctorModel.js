const pool = require("../config/db");

async function createDoctor(data) {
  const { user_id, specialization, qualification, experience, hospital } = data;

  const result = await pool.query(
    `INSERT INTO doctors
    (user_id, specialization, qualification, experience, hospital)
    VALUES ($1,$2,$3,$4,$5)
    RETURNING *`,
    [user_id, specialization, qualification, experience, hospital],
  );

  return result.rows[0];
}

async function getAllDoctors() {
  const result = await pool.query(`
        SELECT
            d.id,
            d.user_id,
            u.full_name,
            u.email,
            d.specialization,
            d.qualification,
            d.experience,
            d.hospital
        FROM doctors d
        JOIN users u
        ON d.user_id = u.id
        ORDER BY d.id
    `);
  return result.rows;
}

async function getDoctorById(id) {
  const result = await pool.query(
    "SELECT d.*, u.full_name, u.email FROM doctors d JOIN users u ON d.user_id = u.id WHERE d.id=$1",
    [id],
  );

  return result.rows[0];
}

async function updateDoctor(id, data) {
  const result = await pool.query(
    `UPDATE doctors
     SET specialization=$1,
         qualification=$2,
         experience=$3,
         hospital=$4
     WHERE id=$5
     RETURNING *`,
    [
      data.specialization,
      data.qualification,
      data.experience,
      data.hospital,
      id,
    ],
  );

  return result.rows[0];
}

async function deleteDoctor(id) {
  await pool.query("DELETE FROM doctors WHERE id=$1", [id]);
}

module.exports = {
  createDoctor,
  getAllDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
};
