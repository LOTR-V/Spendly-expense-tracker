
const User = require("../models/user");
const bcrypt = require("bcrypt");

// Render Register Page
module.exports.renderRegisterForm = (req, res) => {
    res.render("User/register");
};

// Register User
module.exports.registerUser = async (req, res, next) => {
    try {
        const { fullName, email, password, confirmPassword } = req.body;

        if (password !== confirmPassword) {
            return res.status(400).send("Passwords do not match");
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).send("Email already exists");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            fullName,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.redirect("/login");

    } catch (error) {
        next(error);
    }
};

// Render Login Page
module.exports.renderLoginForm = (req, res) => {
    res.render("User/login");
};

// Login User
module.exports.loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).send("User not found");
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).send("Invalid password");
        }

        req.session.userId = user._id;

        res.redirect("/expenses");

    } catch (error) {
        next(error);
    }
};

// Logout User
module.exports.logoutUser = (req, res, next) => {
    req.session.destroy((error) => {
        if (error) {
            return next(error);
        }

        res.redirect("/login");
    });
};
