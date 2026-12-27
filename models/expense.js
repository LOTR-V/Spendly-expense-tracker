const mongoose = require("mongoose");

const expenseSchema = mongoose.Schema({
    expenseName : {
        type:String,
        required:true,
    },
    amount:{
        type:String,
        required:true
    },

    date : {
        type: Date, 
        required: true,
        default: Date.now,
    },

    description:{
        type:String,
        required:true,
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

});

const expense = mongoose.model("expense",expenseSchema);
module.exports = expense;