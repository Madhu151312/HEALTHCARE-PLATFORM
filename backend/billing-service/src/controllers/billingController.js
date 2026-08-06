const billingModel = require("../models/billingModel");

exports.createBill = async (req, res) => {
  try {
    const bill = await billingModel.createBill(req.body);
    res.status(201).json(bill);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBills = async (req, res) => {
  try {
    const bills = await billingModel.getAllBills();
    res.json(bills);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBill = async (req, res) => {
  try {
    const bill = await billingModel.getBillById(req.params.id);

    if (!bill) {
      return res.status(404).json({
        message: "Bill not found",
      });
    }

    res.json(bill);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateBill = async (req, res) => {
  try {
    const bill = await billingModel.updateBill(req.params.id, req.body);

    res.json(bill);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteBill = async (req, res) => {
  try {
    await billingModel.deleteBill(req.params.id);

    res.json({
      message: "Bill deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
