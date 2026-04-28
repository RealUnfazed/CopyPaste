const express = require("express");
const router = express.Router();
const pasteController = require("../controllers/pasteController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/createPaste", pasteController.createPaste);
router.get("/getPaste/:id", pasteController.getPaste);
router.post("/votePaste", pasteController.votePaste);
router.post(
  "/doReport",
  authMiddleware.isAuthenticated(true),
  pasteController.doReport
);
router.get("/getPasteVote", pasteController.getPasteVote);
module.exports = router;
