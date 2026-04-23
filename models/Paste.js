const mongoose = require("mongoose");

const pasteSchema = new mongoose.Schema({
  userId: { type: String },
  creator: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  content: { type: String, required: true },
  pass: { type: String, default: "" },
  url: { type: String, required: true },
  views: { type: Number, default: 0 },
  onetime: { type: Boolean },
  anonymous: { type: Boolean, required: true },
  clanguage: { type: String },
  direction: { type: String, default: "LTR" },
  note: { type: String, default: "" },
  upvote: { type: Number, default: 0 },
  downvote: { type: Number, default: 0 },
  created_at: { type: Date, require: true, default: Date.now() },
  expire_in: { type: Number, required: true },
});

const pastes = mongoose.model("pastes", pasteSchema);

module.exports = pastes;
