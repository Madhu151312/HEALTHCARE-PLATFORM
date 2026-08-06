const pool = require("../config/db");

async function createPatient(data) {
  const {
    user_id,
    phone,
    gender,
    date_of_birth,
    blood_group,
    address,
    emergency_contact,
    emergency_phone,
  } = data;

  const result = await pool.query(
    `INSERT INTO patients
    (user_id, phone, gender, date_of_birth, blood_group, address,
     emergency_contact, emergency_phone)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
    RETURNING *`,
    [
      user_id,
      phone,
      gender,
      date_of_birth,
      blood_group,
      address,
      emergency_contact,
      emergency_phone,
    ],
  );

  return result.rows[0];
}

async function getAllPatients() {
  const result = await pool.query(`
    SELECT
    p.id,
    p.user_id,
    u.full_name,
    u.email,
    p.phone,
    p.gender,
    p.date_of_birth,
    p.blood_group,
    p.address,
    p.emergency_contact,
    p.emergency_phone
    FROM patients p
    JOIN users u
    ON p.user_id=u.id
    ORDER BY p.id
`);

  return result.rows;
}

async function getPatientById(id) {
  const result = await pool.query(
    "SELECT p.*, u.full_name, u.email FROM patients p JOIN users u ON p.user_id = u.id WHERE p.id=$1",
    [id],
  );

  return result.rows[0];
}

async function updatePatient(id, data) {
  const result = await pool.query(
    `UPDATE patients
     SET phone=$1,
         gender=$2,
         date_of_birth=$3,
         blood_group=$4,
         address=$5,
         emergency_contact=$6,
         emergency_phone=$7
     WHERE id=$8
     RETURNING *`,
    [
      data.phone,
      data.gender,
      data.date_of_birth,
      data.blood_group,
      data.address,
      data.emergency_contact,
      data.emergency_phone,
      id,
    ],
  );

  return result.rows[0];
}

async function deletePatient(id) {
  await pool.query("DELETE FROM patients WHERE id=$1", [id]);
}

module.exports = {
  createPatient,
  getAllPatients,
  getPatientById,
  updatePatient,
  deletePatient,
};
