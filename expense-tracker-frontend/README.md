# Expense Tracker Frontend

A simple React frontend built with **Vite**, **Axios**, and **React Router DOM** connected to the Spring Boot Expense Tracker REST APIs (`http://localhost:7777/expense`).

## Project Structure

```text
expense-tracker-frontend/
├── .env
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── api/
    │   ├── axiosInstance.js   # Shared Axios configuration (baseURL, headers, timeout)
    │   └── expenseApi.js      # All CRUD API methods for /expense/*
    ├── components/
    │   ├── ExpenseForm.jsx    # Shared form used for Create and Edit
    │   └── Navbar.jsx         # Navigation links using React Router DOM
    ├── pages/
    │   ├── ExpenseListPage.jsx    # / (List all, filter by category, delete)
    │   ├── CreateExpensePage.jsx  # /create
    │   ├── ExpenseDetailPage.jsx  # /expense/:expenseId
    │   └── EditExpensePage.jsx    # /edit/:expenseId
    ├── App.jsx                # Route definitions
    ├── index.css              # Styling
    └── main.jsx               # React entry point with BrowserRouter
```

## API Mapping

| Function (`src/api/expenseApi.js`) | HTTP Method & Endpoint |
| --- | --- |
| `getAllExpenses()` | `GET /expense/getExpenses` |
| `getExpenseById(expenseId)` | `GET /expense/getExpense/{expenseId}` |
| `getExpensesByCategory(category)` | `GET /expense/getExpense/cat/{category}` |
| `createExpense(expenseData)` | `POST /expense/create` |
| `updateExpense(expenseId, expenseData)` | `PUT /expense/update/{expenseId}` |
| `deleteExpense(expenseId)` | `DELETE /expense/del/{expenseId}` |
| `getHelloMessage()` | `GET /expense/hello` |

## How to Run

1. Make sure MySQL is running and start the Spring Boot backend (`server.port = 7777`).
   - `@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})` has been added to `ExpenseController.java`.
2. Ensure Node.js (v18+) is installed. If not, install it from https://nodejs.org or via `winget install OpenJS.NodeJS.LTS`.
3. Install dependencies and start the frontend:

```bash
cd expense-tracker-frontend
npm install
npm run dev
```

4. Open `http://localhost:5173` in your browser.
