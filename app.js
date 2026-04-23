const config = require("./config");
const express = require("express");
const mongoose = require("mongoose");
const app = express();
const session = require("express-session");
const mainRoutes = require("./routes/mainRoutes");
const authRoutes = require("./routes/authRoutes");
const apiRoutes = require("./routes/apiRoutes");

console.log("Server is starting...");

app.listen(config.appPort, () => {
  console.log(
    `${config.appName} Running on ${config.appHost}:${config.appPort}`
  );
});

mongoose
  .connect(`mongodb://${config.dbHost}:${config.dbPort}/${config.dbName}`)
  .then(() => {
    console.log(
      `Database connected to ${config.dbHost}:${config.dbPort}, Selected database: ${config.dbName}`
    );
  })
  .catch((err) => {
    console.log("Database connection has failed because of: " + err);
  });

app.set("view engine", "ejs");
app.use("/assets", express.static("assets"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: config.sessionSecret,
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false },
  })
);
app.use((req, res, next) => {
  res.locals.appName = config.appName;
  res.locals.appShortDesc = config.appShortDesc;
  res.locals.appDesc = config.appDesc;
  res.locals.appHost = config.appHost;
  res.locals.appPort = config.appPort;
  res.locals.loggedIn = !!(req.session && req.session.user);
  res.locals.user = req.session.user || null;
  next();
});

app.use("/", mainRoutes);
app.use("/auth", authRoutes);
app.use("/api", apiRoutes);
