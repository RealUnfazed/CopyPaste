const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

router.get(
  "/register",
  authMiddleware.isAuthenticated(false),
  authController.registerPage
);
router.get(
  "/login",
  authMiddleware.isAuthenticated(false),
  authController.loginPage
);
router.get(
  "/recovery",
  authMiddleware.isAuthenticated(false),
  authController.recoveryPage
);

router.post(
  "/do-register",
  authMiddleware.isAuthenticated(false),
  authController.doRegister
);

router.post(
  "/do-login",
  authMiddleware.isAuthenticated(false),
  authController.doLogin
);

module.exports = router;
