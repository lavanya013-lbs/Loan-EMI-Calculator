
import { useState,useEffect } from "react";
import "./App.css";

function App() {
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loanHistory, setLoanHistory] = useState([]);

  const calculateEMI = async (e) => {
    e.preventDefault();

    setError("");
    setResult(null);

    if (
      Number(loanAmount) <= 0 ||
      Number(interestRate) <= 0 ||
      Number(tenure) <= 0
    ) {
      setError("Please enter valid loan details.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/loans", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          loanAmount: Number(loanAmount),
          interestRate: Number(interestRate),
          tenure: Number(tenure),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Calculation failed");
      }

      setResult(data.loan);
    } catch (err) {
      setError(err.message);
    }


  };

  

  const fetchLoanHistory = async () => {
    try {
        const response = await fetch("http://localhost:5000/api/loans");

        const data = await response.json();

        setLoanHistory(data);
    } catch (error) {
        console.log("Error fetching loan history:", error);
    }
};

    useEffect(() => {
      fetchLoanHistory();
}, []);

  return (
    <div className="container">
       <button onClick={fetchLoanHistory}>
    View Loan History
</button>



{loanHistory.map((loan) => (
    <div className="loan-card" key={loan._id}>
        <p>Loan Amount: ₹{loan.loanAmount}</p>
        <p>Interest Rate: {loan.interestRate}%</p>
        <p>Tenure: {loan.tenure} months</p>
        <p>Monthly EMI: ₹{loan.monthlyEMI}</p>
        <p>Total Interest: ₹{loan.totalInterest}</p>
        <hr />
    </div>
))}


      <h1>Loan EMI Calculator</h1>
      <p>Calculate your monthly loan repayment</p>

      <form onSubmit={calculateEMI}>
        <label>Loan Amount (₹)</label>
        <input
          type="number"
          value={loanAmount}
          onChange={(e) => setLoanAmount(e.target.value)}
          placeholder="Enter loan amount"
          required
          
        />

        <label>Interest Rate (% per year)</label>
        <input
          type="number"
          value={interestRate}
          onChange={(e) => setInterestRate(e.target.value)}
          placeholder="Enter interest rate"
          required
          
          step="any"
        />

        <label>Tenure (Months)</label>
        <input
          type="number"
          value={tenure}
          onChange={(e) => setTenure(e.target.value)}
          placeholder="Enter tenure"
          required
          
        />

        <button type="submit">Calculate EMI</button>
      </form>

      {error && <p className="error">{error}</p>}

      {result && (
        <div className="result">
          <h2>EMI Results</h2>
          <p>Monthly EMI: ₹{result.monthlyEMI}</p>
          <p>Total Interest: ₹{result.totalInterest}</p>
          <p>Loan Amount: ₹{result.loanAmount}</p>
        </div>
      )}
    </div>
  );
}

export default App;
