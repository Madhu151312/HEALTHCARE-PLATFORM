const pool = require("../config/db");

async function createNotification(data) {
  const result = await pool.query(
    `INSERT INTO notifications
    (user_id,title,message,notification_type,is_read)
    VALUES($1,$2,$3,$4,$5)
    RETURNING *`,
    [
      data.user_id,
      data.title,
      data.message,
      data.notification_type,
      data.is_read,
    ],
  );

  return result.rows[0];
}

async function getAllNotifications() {
  const result = await pool.query("SELECT * FROM notifications ORDER BY id");

  return result.rows;
}

async function getNotificationById(id) {
  const result = await pool.query("SELECT * FROM notifications WHERE id=$1", [
    id,
  ]);

  return result.rows[0];
}

async function updateNotification(id, data) {
  const result = await pool.query(
    `UPDATE notifications
     SET title=$1,
         message=$2,
         notification_type=$3,
         is_read=$4
     WHERE id=$5
     RETURNING *`,
    [data.title, data.message, data.notification_type, data.is_read, id],
  );

  return result.rows[0];
}

async function deleteNotification(id) {
  await pool.query("DELETE FROM notifications WHERE id=$1", [id]);
}

module.exports = {
  createNotification,
  getAllNotifications,
  getNotificationById,
  updateNotification,
  deleteNotification,
};
