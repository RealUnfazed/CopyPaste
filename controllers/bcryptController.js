const bcrypt = require("bcrypt");

async function hashIt(key) {
  var hashedKey = await bcrypt.hash(key, 10);
  return hashedKey;
}

function compareKey(old, current) {
  return bcrypt.compare(old, current);
}

module.exports = {
  hashIt: hashIt,
  compareKey: compareKey,
};
