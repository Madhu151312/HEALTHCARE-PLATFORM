const pool = require("../config/db");

async function createBill(data) {
  const result = await pool.query(
    `INSERT INTO bills
    (patient_id, appointment_id, amount, payment_status, payment_method)
    VALUES ($1,$2,$3,$4,$5)
    RETURNING *`,
    [
      data.patient_id,
      data.appointment_id,
      data.amount,
      data.payment_status,
      data.payment_method,
    ],
  );

  return result.rows[0];
}

async function getAllBills() {
  const result = await pool.query("SELECT * FROM bills ORDER BY id");
  return result.rows;
}

async function getBillById(id) {
  const result = await pool.query("SELECT * FROM bills WHERE id=$1", [id]);
  return result.rows[0];
}

async function updateBill(id, data) {
  const result = await pool.query(
    `UPDATE bills
     SET amount=$1,
         payment_status=$2,
         payment_method=$3
     WHERE id=$4
     RETURNING *`,
    [data.amount, data.payment_status, data.payment_method, id],
  );

  return result.rows[0];
}

async function deleteBill(id) {
  await pool.query("DELETE FROM bills WHERE id=$1", [id]);
}

module.exports = {
  createBill,
  getAllBills,
  getBillById,
  updateBill,
  deleteBill,
};
