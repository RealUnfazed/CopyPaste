const mongoose = require("mongoose");
const bcryptor = require("../controllers/bcryptController");

const userSchema = new mongoose.Schema({
  username: { type: String, require: true },
  password: { type: String, require: true },
  email: { type: String, require: true },
  joined_at: { type: Date, default: Date.now() },
});

userSchema.methods.comparePassword = function (password) {
  return bcryptor.compareKey(password, this.password);
};

const users = mongoose.model("users", userSchema);

module.exports = users;
