const config = require("../config");
const Paste = require("../models/Paste");

module.exports = {
  mainPage: (req, res) => {
    if (!req.session.user) {
      res.render("index", { loggedIn: false });
    } else {
      res.render("index", { loggedIn: true });
    }
  },
  tosPage: (req, res) => {
    res.render("terms-of-service");
  },
  ppPage: (req, res) => {
    res.render("privacy-policy");
  },
  sharePastePage: async (req, res) => {
    const requestedPaste = await Paste.findOne({ url: req.params.id });
    if (requestedPaste) {
      res.render("share-paste", {
        success: true,
        pasteUrl: `${config.appHost}:${config.appPort}/view-paste/${requestedPaste.url}`,
        anonymous: requestedPaste.anonymous,
        creator: requestedPaste.creator,
      });
    } else {
      res.render("404-paste");
    }
  },
};
