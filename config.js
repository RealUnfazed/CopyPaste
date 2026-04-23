require("dotenv").config();

module.exports = {
  appName: process.env.APPLICATION_NAME,
  appShortDesc: process.env.APPLICATION_SHORT_DESCRIPTION,
  appDesc: process.env.APPLICATION_DESCRIPTION,
  appVersion: process.env.APPLICATION_VERSION,
  appHost: process.env.APPLICATION_HOST,
  appPort: process.env.APPLICATION_PORT,
  dbHost: process.env.DATABASE_HOST,
  dbPort: process.env.DATABASE_PORT,
  dbUser: process.env.DATABASE_USER,
  dbPass: process.env.DATABASE_PASS,
  dbName: process.env.DATABASE_NAME,
  sessionSecret: process.env.SESSION_SECRET,
  defaultExpiration: process.env.DEFAULT_EXPIRATION,
};
