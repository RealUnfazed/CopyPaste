const express = require("express");
const router = express.Router();
const mainController = require("../controllers/mainController");
const pasteController = require("../controllers/pasteController");

router.get("/", mainController.mainPage);
router.get("/tos", mainController.tosPage);
router.get("/pp", mainController.ppPage);
router.get("/share-paste/:id", mainController.sharePastePage);
router.get("/create-paste", pasteController.createPastePage);
router.get("/view-paste/:id", pasteController.viewPastePage);
module.exports = router;
