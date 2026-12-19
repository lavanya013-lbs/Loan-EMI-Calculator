const express =  require ("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const app = express();
app.use(cors());
app.use(express.json());

const Loan = require("./models/loan");


mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });




app.post("/api/loans", async (req, res) => {
    try {
        const { loanAmount, interestRate, tenure } = req.body;

        // Validate inputs
        if (loanAmount <= 0 || interestRate <= 0 || tenure <= 0) {
            return res.status(400).json({
                message: "Please enter valid loan details"
            });
        }

        // Calculate monthly interest rate
        const monthlyRate = interestRate / 12 / 100;

        // Calculate EMI
        const monthlyEMI =
            (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenure)) /
            (Math.pow(1 + monthlyRate, tenure) - 1);

        // Calculate total interest
        const totalPayment = monthlyEMI * tenure;
        const totalInterest = totalPayment - loanAmount;

        // Save loan details in MongoDB
        const newLoan = new Loan({
            loanAmount,
            interestRate,
            tenure,
            monthlyEMI: Number(monthlyEMI.toFixed(2)),
            totalInterest: Number(totalInterest.toFixed(2))
        });

        await newLoan.save();

        res.status(201).json({
            message: "Loan EMI calculated successfully",
            loan: newLoan
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
});

app.get("/api/loans", async (req, res) => {
    try {
        const loans = await Loan.find();

        res.status(200).json(loans);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve loans"
        });
    }
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});