
const Expense = require("../models/expense.js");

// Dashboard Controller
module.exports.dashboard = async (req, res, next) => {
    try {
        const allExpense = await Expense.find({user: req.user._id});
        res.render("expenses/dashboard", { allExpense });
    } catch (error) {
        next(error);
    }
};

// New Expense Controller
module.exports.renderNewForm = (req, res) => {
    res.render("expenses/new");
};

// Create Expense Controller
module.exports.createExpense = async (req, res, next) => {
    try {
        const { expenseName, amount, date, description } = req.body;

        const newExpense = new Expense({
            expenseName,
            amount,
            date,
            description,
            user:req.user.id
        });

        await newExpense.save();

        res.redirect("/expenses");
    } catch (error) {
        next(error);
    }
};

// Show Expense Controller
module.exports.showExpense = async (req, res, next) => {
    try {
        const { id } = req.params;

        console.log("URL Expense ID:", id);
        console.log("Logged User ID:", req.user._id);
        const expense = await Expense.findOne({
            _id: id,
            user:req.user._id
        });

        if (!expense) {
            return res.status(404).send("Expense not found");
        }

        res.render("expenses/show", { expense });
    } catch (error) {
        next(error);
    }
};

// Edit Expense Controller
module.exports.renderEditForm = async (req, res, next) => {
    try {
        const { id } = req.params;

        console.log("Expense ID:", req.params.id);
        console.log("Logged-in User ID:", req.user.id);
        const expense = await Expense.findOne({
        _id: id,
        user: req.user.id
});

        if (!expense) {
            return res.status(404).send("Expense not found");
        }

        res.render("expenses/update", { expense });
    } catch (error) {
        next(error);
    }
};

// Update Expense Controller
module.exports.updateExpense = async (req, res, next) => {
    try {
        const { id } = req.params;
        const{expenseName,amount,date,description} = req.body;

        const updatedExpense = await Expense.findOneAndUpdate(
        {
            _id : id,
            user: req.user.id
        }, 
        
        {
            expenseName,
            amount,
            date,
            description
        },
        
        {
            runValidators: true, new: true ,
            new:true
        }
            
        );

        if (!updatedExpense) {
            return res.status(404).send("Expense not found");
        }

        res.redirect("/expenses");
    } catch (error) {
        next(error);
    }
};

// Delete Expense Controller
module.exports.deleteExpense = async (req, res, next) => {
    try {
        const{id} = req.params;
        const deletedExpense = await Expense.findOneAndDelete({
            _id: id,
            user: req.user.id
        });
    

        if (!deletedExpense) {
            return res.status(404).send("Expense not found");
        }

        res.redirect("/expenses");
    } catch (error) {
        next(error);
    }
};
