const mongoose = require("mongoose");

const loanSchema = new mongoose.Schema({
    loanAmount: {
        type: Number,
        required: true
    },
    interestRate: {
        type: Number,
        required: true
    },
    tenure: {
        type: Number,
        required: true
    },
    monthlyEMI: {
        type: Number,
        required: true
    },
    totalInterest: {
        type: Number,
        required: true
    }
});

const Loan = mongoose.model("Loan", loanSchema);

module.exports = Loan;