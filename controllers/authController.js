const User = require("../models/User");
const validator = require("../helpers/validator");
const bcryptor = require("./bcryptController");

module.exports = {
  registerPage: (req, res) => {
    res.render("register");
  },
  loginPage: (req, res) => {
    res.render("login");
  },
  recoveryPage: (req, res) => {
    res.render("recovery");
  },
  doRegister: async (req, res) => {
    var { username, email, password, cpassword, terms } = req.body;
    var agreement = terms === "on";
    var userCheck = validator.validateUsername(username);
    if (!userCheck.isValid) {
      return res.json(userCheck.message);
    }
    var passCheck = validator.checkPasswordStrength(password);
    if (!passCheck.isValid) {
      return res.json(passCheck.message);
    }
    var emailCheck = validator.validateEmail(email);
    if (!emailCheck.isValid) {
      return res.json(emailCheck.message);
    }
    if (password != cpassword) {
      return res.json({
        status: "failed",
        message: "Passwords doesn't match.",
      });
    }
    if (!agreement) {
      return res.json({
        status: "failed",
        message: "You must agree to our ToS and PP.",
      });
    }
    var isUserExist = await User.findOne({ username });
    var isEmailExist = await User.findOne({ email });
    if (isUserExist || isEmailExist) {
      res.json({
        status: "failed",
        message: "An account already exist with this information.",
      });
    } else {
      var hashedPassword = await bcryptor.hashIt(password);
      var user = new User({ username, password: hashedPassword, email });
      await user.save();

      res.status(200).json({
        status: "success",
        message: "Account created, You may login now.",
      });
    }
  },
  doLogin: async (req, res) => {
    var { email, password } = req.body;
    var isUser = await User.findOne({ email });
    if (!isUser && !(await isUser.comparePassword(password))) {
      return res.json({
        status: "failed",
        message: "Please ensure that the information is valid and try again.",
      });
    } else {
      req.session.user = {
        uid: isUser._id,
        username: isUser.username,
        email: isUser.email,
        joined_at: isUser.joined_at,
      };
    }
    res.json({ status: "success", message: "You have logged in successfuly." });
  },
  // doRegister: async (req, res) => {
  //   const registerData = {
  //     username: req.body.username,
  //     email: req.body.email,
  //     password: req.body.password,
  //     cPassword: req.body.confirmPassword,
  //   };
  //   if (
  //     registerData.username == null ||
  //     registerData.email == null ||
  //     registerData.password == null ||
  //     registerData.cPassword == null
  //   ) {
  //     return res
  //       .status(400)
  //       .json({ status: "failed", message: "Please fill all the inputs." });
  //   }
  //   if (registerData.password != registerData.cPassword) {
  //     return res
  //       .status(400)
  //       .json({ status: "failed", message: "Passwords doesn't match." });
  //   }
  //   var checkAvailablity = await User.findOne(
  //     { email: registerData.email },
  //     { username: registerData.username }
  //   );
  //   if (checkAvailablity) {
  //     return res.status(400).json({
  //       status: "failed",
  //       message: "An account with this email or username already exist.",
  //     });
  //   }
  //   var newUser = await User.create();
  // },
};
