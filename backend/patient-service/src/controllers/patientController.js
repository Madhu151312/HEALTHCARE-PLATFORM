const patientModel = require("../models/patientModel");

exports.createPatient = async (req, res) => {
  try {
    const patient = await patientModel.createPatient(req.body);
    res.status(201).json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPatients = async (req, res) => {
  try {
    const patients = await patientModel.getAllPatients();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPatient = async (req, res) => {
  try {
    const patient = await patientModel.getPatientById(req.params.id);

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updatePatient = async (req, res) => {
  try {
    const patient = await patientModel.updatePatient(req.params.id, req.body);

    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deletePatient = async (req, res) => {
  try {
    await patientModel.deletePatient(req.params.id);

    res.json({
      message: "Patient deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
