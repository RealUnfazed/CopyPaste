require("../config").appHost;
require("../config").appPort;

// authentication 2 function e dar yek function, intorie ke ye isProtected darim
// va in isProtected be manaye safhe hasas hast ya na mesle ye panel admin
// garche ke ma mitunim isProtected ham ndshte bashim ama hamchenan ye check pull
// konim, mesalesh baraye safehat login, ye check grfte mishe ba value false
// agar if emon ke isProtected va vaziat session ro check mikone bargharar bod
// mire be safhe profile khodesh, chon taeid shode taraf auth ye safhe gheyre hasas
// ro khaste, va taze taeid am shode ke login am hast az ghabl pas redirect mishe
// on yeki if am khalaf hamine, safhe hasase, taraf am login nist, pas byd bere login
// agarm ke hich kodum in dastana nabod, mesal taraf mikhad bere profile esh ma kafie
// toye route bgim auth(true), dige safhe mohem nist, vaghti auth true hast va karbar
// login nbshe shoot mishe login dar har soorate ghazie, comment jahate yadavari btw.

module.exports = {
  isAuthenticated: (isProtected) => {
  return (req, res, next) => {
    const isApi = req.path.startsWith('/api');

    if (isProtected && !req.session.user) {
      return isApi ? res.status(401).json({ status: "failed", message: "not authenticated." }) : res.redirect("/login");
    }
    if (!isProtected && req.session.user) {
      return isApi ? res.status(400).json({ status: "failed", message: "already authenticated." }) : res.redirect("/profile");
    }
    next();
  };
},
};
