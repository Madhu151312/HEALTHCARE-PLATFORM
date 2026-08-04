const pool = require("../config/db");

async function createAppointment(data) {
  const { patient_id, doctor_id, appointment_date, status, remarks } = data;

  const result = await pool.query(
    `INSERT INTO appointments
    (patient_id, doctor_id, appointment_date, status, remarks)
    VALUES ($1,$2,$3,$4,$5)
    RETURNING *`,
    [patient_id, doctor_id, appointment_date, status, remarks],
  );

  return result.rows[0];
}

async function getAllAppointments() {
  const result = await pool.query("SELECT * FROM appointments ORDER BY id");

  return result.rows;
}

async function getAppointmentById(id) {
  const result = await pool.query("SELECT * FROM appointments WHERE id=$1", [
    id,
  ]);

  return result.rows[0];
}

async function updateAppointment(id, data) {
  const result = await pool.query(
    `UPDATE appointments
     SET patient_id=$1,
         doctor_id=$2,
         appointment_date=$3,
         status=$4,
         remarks=$5
     WHERE id=$6
     RETURNING *`,
    [
      data.patient_id,
      data.doctor_id,
      data.appointment_date,
      data.status,
      data.remarks,
      id,
    ],
  );

  return result.rows[0];
}

async function deleteAppointment(id) {
  await pool.query("DELETE FROM appointments WHERE id=$1", [id]);
}

module.exports = {
  createAppointment,
  getAllAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment,
};
