const mongoose = require("mongoose");

const voteSchema = new mongoose.Schema({
  vote_type: { type: String, enum: ["up", "down"] },
  vote_by: { type: String, required: true },
  vote_at: { type: Date, default: Date.now() },
  vote_for: { type: String, required: true },
});

const votes = mongoose.model("votes", voteSchema);

module.exports = votes;
