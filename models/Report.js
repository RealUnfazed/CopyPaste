const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
  report_type: { enum: ["user", "paste"] }, // user or paste
  report_by: { type: String, required: true },
  report_at: { type: Date, default: Date.now() },
  report_identity: { type: String, required: true },
});

const reports = mongoose.model("reports", reportSchema);

module.exports = reports;
