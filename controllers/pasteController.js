const config = require("../config");
const Paste = require("../models/Paste");
const Report = require("../models/Report");
const Vote = require("../models/Vote");

function generatePasteId(length = 7) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  return Array.from({ length }, () =>
    chars.charAt(Math.floor(Math.random() * chars.length))
  ).join("");
}

const EXPIRATION_MAP = {
  "10m": 10,
  "1h": 60,
  "1d": 1440,
  "1w": 10080,
  never: 0,
};
module.exports = {
  createPastePage: (req, res) => {
    var loggedIn = false;
    if (req.session.user) {
      loggedIn = true;
    }
    res.render("create-paste", { loggedIn: loggedIn });
  },
  viewPastePage: async (req, res) => {
    var requestedPaste = await Paste.findOne({ url: req.params.id });
    if (!requestedPaste) {
      return res.status(400).send("404 Not found.");
    }
    var loggedIn = false;
    if (req.session.user) {
      loggedIn = true;
    }
    var hasPassword = requestedPaste.pass && requestedPaste.pass.trim() !== "";
    if (requestedPaste.onetime && requestedPaste.views >= 1) {
      return res.status(403).send("this paste was one-time and it's expired.");
    }
    return res.render("view-paste", {
      paste: {
        id: requestedPaste.url,
        expirationMinutes: requestedPaste.expire_in,
        isOneTime: requestedPaste.onetime,
        language: requestedPaste.clanguage,
        showPasswordForm: hasPassword,
        views: requestedPaste.views + 1,
        loggedIn: loggedIn,
        creatorNotes: requestedPaste.note,
      },
    });
  },
  getPaste: async (req, res) => {
    var requestedPaste = await Paste.findOne({ url: req.params.id });
    if (!requestedPaste) {
      return res.status(404).send("404 Not found.");
    }
    // handle one time later | fargh req.params ba req.query
    if (
      requestedPaste.pass &&
      requestedPaste.pass.trim() !== "" &&
      requestedPaste.pass !== req.query.password
    ) {
      return res.status(403).send("incorrect password");
    }
    await Paste.updateOne({ url: requestedPaste.url }, { $inc: { views: 1 } });
    return res.json({
      content: requestedPaste.content,
      isOneTime: requestedPaste.onetime,
      language: requestedPaste.clanguage,
    });
  },
  createPaste: async (req, res) => {
    try {
      var { contents, password, language, expiration, oneTime, tos } = req.body;
      var serviceTos = tos === "on";
      var isOneTime = oneTime === "on";
      var getPassword = password ? password : "";
      var expirationMinutes =
        EXPIRATION_MAP[expiration] || EXPIRATION_MAP[config.defaultExpiration];
      if (!contents) {
        return res.status(500).json({ error: "Content can't be empty." });
      }
      if (!req.session.user && expirationMinutes == 0) {
        return res.status(500).json({
          error: "You can't create permanent pastes without account.",
        });
      }
      if (!serviceTos) {
        return res.status(500).json({ error: "You must agree to the ToS." });
      }
      var anonymous = false;
      var creator = "";
      var uid = "";
      var pasteId = "";
      if (req.session.user) {
        pasteId = generatePasteId(7);
        anonymous = false;
        uid = req.session.user.uid;
      } else {
        pasteId = generatePasteId(10);
        anonymous = true;
        uid = "";
      }
      var newPaste = new Paste({
        userId: uid,
        content: contents,
        pass: getPassword,
        expire_in: expirationMinutes,
        onetime: isOneTime,
        anonymous: anonymous,
        clanguage: language,
        url: pasteId,
      });
      var savePaste = await newPaste.save();
      if (savePaste) {
        res.status(200).json({ success: true, pasteId: pasteId });
      } else {
        res
          .status(500)
          .json({ error: "Something went wrong! Please try again later." });
      }
    } catch (error) {
      res.status(500).json({ error: "Something went wrong." });
    }
  },

  getMyVotes: async (req, res) => {
    const { vPaste } = req.body;
    if (vPaste) {
    } else {
      res.status(400).json({ status: "failed", message: "paste id missing." });
    }
  },

  getPasteVote: async (req, res) => {
    const { pasteId } = req.query;
    const identifier = req.session.user;

    if (!pasteId) {
      return res
        .status(400)
        .json({ status: "failed", message: "pasteId required" });
    }

    const paste = await Paste.findOne({ url: pasteId });
    if (!paste) {
      return res
        .status(404)
        .json({ status: "failed", message: "paste not found" });
    }

    let userVote = null;
    if (identifier && identifier.uid) {
      const vote = await Vote.findOne({
        vote_by: identifier.uid,
        vote_for: pasteId,
      });
      if (vote) {
        userVote =
          vote.vote_type === "up" || vote.vote_type === "down"
            ? vote.vote_type
            : null;
      }
    }

    return res.status(200).json({
      status: "success",
      upCount: paste.upvote,
      downCount: paste.downvote,
      userVote: userVote,
    });
  },

  votePaste: async (req, res) => {
    const { vType, vPaste } = req.body;
    const identifier = req.session.user;
    console.log(identifier.uid);
    if (!(vType === "up" || vType === "down")) {
      return res
        .status(400)
        .json({ status: "failed", message: "invalid vote type." });
    }
    if (!vPaste) {
      return res
        .status(400)
        .json({ status: "failed", message: "invalid paste." });
    }

    const thePaste = await Paste.findOne({ url: vPaste });
    if (!thePaste) {
      return res
        .status(404)
        .json({ status: "failed", message: "paste not found." });
    }

    let action = null;
    const incrementField = vType === "up" ? "upvote" : "downvote";

    const existingSame = await Vote.findOne({
      vote_by: identifier.uid,
      vote_for: vPaste,
      vote_type: vType,
    });

    if (existingSame) {
      await Vote.deleteOne({ _id: existingSame._id });
      await Paste.updateOne(
        { url: vPaste },
        { $inc: { [incrementField]: -1 } }
      );
      action = "removed";
    } else {
      const oppositeType = vType === "up" ? "down" : "up";
      const oppositeField = oppositeType === "up" ? "upvote" : "downvote";
      const existingOpposite = await Vote.findOne({
        vote_by: identifier.uid,
        vote_for: vPaste,
        vote_type: oppositeType,
      });

      if (existingOpposite) {
        await Vote.deleteOne({ _id: existingOpposite._id });
        await Paste.updateOne(
          { url: vPaste },
          { $inc: { [oppositeField]: -1 } }
        );
        action = "swapped";
      } else {
        action = "voted";
      }

      const newVote = new Vote({
        vote_by: identifier.uid,
        vote_type: vType,
        vote_for: vPaste,
      });
      await newVote.save();
      await Paste.updateOne({ url: vPaste }, { $inc: { [incrementField]: 1 } });
    }

    const updatedPaste = await Paste.findOne({ url: vPaste });
    return res.status(200).json({
      status: "success",
      message: action === "removed" ? "vote removed." : "thanks for your vote.",
      action: action,
      upCount: updatedPaste.upvote,
      downCount: updatedPaste.downvote,
    });
  },

  doReport: async (req, res) => {
    const { rType, rPaste } = req.body;
    const identifier = req.session.user;
    if (!rType || !rPaste) {
      return res
        .status(400)
        .json({ status: "failed", message: "bad request." });
    }

    var targetIdentifier = null;
    var grabTarget = await Paste.findOne({ url: rPaste });
    if (rType == "user" && rPaste != null) {
      if (grabTarget.anonymous) {
        return res.status(400).json({
          status: "failed",
          message: "anonymous pastes doesn't have a specific user to report.",
        });
      }
      const reportUser = await User.findOne({ username: grabTarget.creator });
      if (reportUser) {
        targetIdentifier = grabTarget.url;
        res.status(200).json({
          status: "success",
          message: "User " + identifier + "reported.",
        });
      } else {
        res.status(404).json({ status: "failed", message: "user not found." });
      }
    } else if (rType == "paste") {
      const reportPaste = await Paste.findOne({ url: identifier });
      if (reportPaste) {
        targetIdentifier = grabTarget.creator;
        res.status(200).json({
          status: "success",
          message: "Paste with specified id '" + identifier + "' reported.",
        });
      } else {
        res.status(404).json({ status: "failed", message: "paste not found." });
      }
    } else {
      return res
        .status(400)
        .json({ status: "failed", message: "Bad request." });
    }
    const addReport = new Report({
      report_type: rType,
      report_identity: targetIdentifier,
      reported_by: identifier,
    });
    await addReport.save();
  },
};
