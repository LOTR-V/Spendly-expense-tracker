require("dotenv").config();
const express = require("express");
const app = express();
const session = require("express-session");
const path = require("path");
const ejsMate = require("ejs-mate");
const methodOverride = require('method-override');


const expenseRoutes = require("./routes/expenseRoutes");
const authRoutes = require("./routes/authRoutes");

app.engine("ejs",ejsMate);
app.use(methodOverride("_method"));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

app.use(express.static(path.join(__dirname,"/public")));
app.use(express.urlencoded({ extended: true })); 
app.use(express.json()); 


app.use(session({
secret: process.env.SESSION_SECRET,
resave: false,
saveUninitialized: false
}));

 // Expense Router  
app.use("/expenses", expenseRoutes);

// Auth Router
app.use("/", authRoutes);

// Home Route
app.get("/", (req, res) => {
    res.redirect("/login");
});



module.exports = app;

















// // SignUp route
// app.get("/register",(req,res)=>{
//     console.log("request received");
//     res.render('User/register');
// })

// app.post("/register",async (req, res) => {
//     console.log("post register");
//     try {
//         const { fullName, email, password, confirmPassword } = req.body;
//         // console.log(req.body)

//         if (password !== confirmPassword) {
//             return res.status(400).json({ message: "Passwords do not match" });
//         }

//         let user = await User.findOne({ email });
//         if (user) {
//             return res.status(400).json({ message: "Email already exists" });
//         }

//         const hashedPassword = await bcrypt.hash(password, 10);


//         user = new User({
//             fullName,
//             email,
//             password: hashedPassword,

//         });

//         console.log(user);

//         await user.save().then(()=>{console.log("data Saved")});

//         res.render('User/login')
    
//     } catch (error) {
//         console.error("Signup Error:", error);
//         res.status(500).json({ message: "Server Error", error: error.message });
//     }   
// });

// // login route
// app.get("/login",(req,res)=>{
//     res.render('User/login');
// })

// app.post("/login",async (req, res) => {

//     try{
//   const { email, password } = req.body;

//   const user = await User.findOne({ email });
//   console.log(user);

//   if (!user) {
//     return res.status(400).json({ message: "User Not Found" });
//   }

//   const isMatch = await bcrypt.compare(password, user.password);

//   if (!isMatch) {
//     return res.status(400).json({ message: "Invalid Password" });
//   }

//   req.session.user = user.email;

//   res.redirect("/expenses");

//   } catch (error) {

//         console.error("Signup Error:", error);
//         res.status(500).json({ message: "Server Error", error: error.message });
//     }  

// });

//  // Logout Route

//  app.get("/logout", (req, res) => {
//     console.log("logout hitted");
//   req.session.destroy(() => {
//     res.redirect("/login");
//   });
// });

// app.get("/",(req,res) => {
//     res.redirect("/login");
// })



