# Loan EMI Calculator

A full-stack Loan EMI Calculator built using the MERN stack. This application allows users to calculate monthly loan EMIs, view total interest payable, and retrieve previously saved loan details.

## Features

- Calculate monthly loan EMI.
- Enter loan amount, annual interest rate, and loan tenure.
- Display monthly EMI and total interest.
- Save loan calculation details in MongoDB.
- Retrieve previously saved loan history.
- Simple and user-friendly interface.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

## Project Structure

```text
emi_project/
├── backend/
│   ├── model/
│   │   └── loan.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/lavanya013-lbs/Loan-EMI-Calculator.git
cd Loan-EMI-Calculator
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check backend status |
| POST | `/api/loans` | Calculate and save loan details |
| GET | `/api/loans` | Retrieve all saved loan records |

## EMI Calculation Formula

EMI is calculated using:

\[
EMI = \frac{P \times R \times (1+R)^N}{(1+R)^N-1}
\]

Where:

- P = Principal loan amount
- R = Monthly interest rate
- N = Loan tenure in months

## Author

**Lavanya S.**

GitHub: https://github.com/lavanya013-lbs
