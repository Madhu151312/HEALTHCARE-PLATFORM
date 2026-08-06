const appointmentModel = require("../models/appointmentModel");

exports.createAppointment = async (req, res) => {
  try {
    const appointment = await appointmentModel.createAppointment(req.body);
    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAppointments = async (req, res) => {
  try {
    const appointments = await appointmentModel.getAllAppointments();
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAppointment = async (req, res) => {
  try {
    const appointment = await appointmentModel.getAppointmentById(
      req.params.id,
    );

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateAppointment = async (req, res) => {
  try {
    const appointment = await appointmentModel.updateAppointment(
      req.params.id,
      req.body,
    );

    res.json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteAppointment = async (req, res) => {
  try {
    await appointmentModel.deleteAppointment(req.params.id);

    res.json({
      message: "Appointment deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
