module.exports = {
  checkPasswordStrength(password) {
    const minLength = 8;

    if (!password) {
      return { isValid: false, message: "رمز عبور نمیشه خالی باشه." };
    }

    if (password.length < minLength) {
      return {
        isValid: false,
        message: `رمز عبور باید حداقل ${minLength} کاراکتر باشه.`,
      };
    }

    if (!/[A-Z]/.test(password)) {
      return {
        isValid: false,
        message: "رمز عبور باید شامل حداقل یه حرف بزرگ باشه.",
      };
    }

    if (!/[a-z]/.test(password)) {
      return {
        isValid: false,
        message: "رمز عبور باید شامل حداقل یه حرف کوچک باشه.",
      };
    }

    if (!/[0-9]/.test(password)) {
      return {
        isValid: false,
        message: "رمز عبور باید شامل حداقل یه عدد باشه",
      };
    }

    if (!/[^A-Za-z0-9]/.test(password)) {
      return {
        isValid: false,
        message:
          "رمز عبور باید شامل حداقل یدونه کاراکتر خاص (مثل نقطه، خط تیره و...) باشه.",
      };
    }

    return { isValid: true, message: "رمز عبور اوکیه." };
  },
  validateUsername(username) {
    const minLen = 4;
    const maxLen = 20;

    const bannedWords = [
      "admin",
      "root",
      "system",
      "api",
      "login",
      "register",
      "support",
      "sales",
      "info",
      "contact",
      "blog",
      "shop",
    ];

    if (!username) {
      return { isValid: false, message: "نام کاربری نمیشه خالی باشه." };
    }

    if (username.length < minLen || username.length > maxLen) {
      return {
        isValid: false,
        message: `نام کاربری باید بین ${minLen} تا ${maxLen} کاراکتر باشه.`,
      };
    }

    const validCharsRegex = /^[a-zA-Z0-9_]+$/;
    if (!validCharsRegex.test(username)) {
      return {
        isValid: false,
        message: "نام کاربری فقط انگلیسی باشه میتونه شامل عدد و _ هم باشه.",
      };
    }

    if (username.startsWith("_") || username.endsWith("_")) {
      return {
        isValid: false,
        message: "نام کاربری نمیشه با _ شروع بشه",
      };
    }
    if (bannedWords.includes(username.toLowerCase())) {
      return {
        isValid: false,
        message:
          "این نام کاربری مجاز نیست با نام کاربری دیگه دوباره امتحان کن.",
      };
    }
    return { isValid: true, message: "نام کاربری اوکیه." };
  },
  validateEmail(email) {
    if (!email) {
      return { isValid: false, message: "ایمیل نمیشه خالی گذاشت." };
    }
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailRegex.test(email)) {
      return { isValid: false, message: "فرمت ایمیل نامعتبره." };
    }
    return { isValid: true, message: "ایمیل اوکیه." };
  },
};
