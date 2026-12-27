// function isLoggedIn(req, res, next) {
//   if (!req.session.user) {
//     return res.redirect("/login");
//   }
//   next();
// }

// module.exports = isLoggedIn;


const User = require("../models/user");

async function isLoggedIn(req, res, next) {
    try {
        // Check whether user is logged in
        if (!req.session.userId) {
            return res.redirect("/login");
        }

        // Find user in database
        const user = await User.findById(req.session.userId);

        // Check whether user exists
        if (!user) {
            return res.redirect("/login");
        }

        // Store logged-in user in request
        req.user = user;

        console.log("Session User ID:", req.session.userId);
        console.log("Authenticated User:", req.user);

        next();

    } catch (error) {
        next(error);
    }
}

module.exports = isLoggedIn;
