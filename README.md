# 💰 Expense Tracker

<p align="center">
  A full-stack web application to record, manage, and track everyday expenses.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-25-orange?logo=openjdk" alt="Java 25" />
  <img src="https://img.shields.io/badge/Spring%20Boot-4.2-brightgreen?logo=springboot" alt="Spring Boot" />
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-Frontend-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/MySQL-Database-4479A1?logo=mysql&logoColor=white" alt="MySQL" />
</p>

## 📌 Project Overview

Expense Tracker is a full-stack web application developed to simplify everyday expense management. It allows users to create, view, update, delete, and filter expense records through an interactive user interface.

The frontend is developed using **React** and **Vite**, while the backend is built with **Java and Spring Boot**. Expense data is stored in a **MySQL** database using Spring Data JPA and Hibernate.

## ✨ Features

- ➕ Add new expense records.
- 📋 View all recorded expenses.
- 🔍 View individual expense details.
- 🏷️ Filter expenses by category.
- ✏️ Update existing expense records.
- 🗑️ Delete expense records with confirmation.
- 📊 Display expense count and total amount.
- ⚡ Handle loading, success, empty, and error states.
- 🔗 Connect frontend and backend using REST APIs.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, JavaScript, HTML5, CSS3 |
| Frontend Tool | Vite |
| Routing | React Router DOM |
| HTTP Client | Axios |
| Backend | Java 25, Spring Boot 4.2 |
| Persistence | Spring Data JPA, Hibernate |
| Database | MySQL |
| Build Tool | Maven |
| Supporting Tools | Lombok, Spring Boot DevTools |

## 🏗️ Application Architecture

The application follows a frontend-backend architecture.

```text
        React Frontend
              |
              | HTTP Requests (Axios)
              |
        Spring Boot REST API
              |
           Controller
              |
            Service
              |
          Repository
              |
          MySQL Database
```

### 🔄 Request Flow

1. The user performs an operation through the React interface.
2. Axios sends an HTTP request to the Spring Boot backend.
3. The Controller receives and processes the request.
4. The Service layer handles the application logic.
5. The Repository interacts with the MySQL database.
6. The response is returned to the frontend and displayed to the user.

## 📂 Project Structure

```text
Expense-Tracker/
│
├── expencetracker/
│   └── expencetracker/
│       ├── src/
│       │   └── main/
│       │       ├── java/
│       │       │   └── com/rakesh/expensetracker/
│       │       │       ├── controller/
│       │       │       │   └── ExpenseController.java
│       │       │       ├── model/
│       │       │       │   └── ExpenseTracker.java
│       │       │       ├── repo/
│       │       │       │   └── ExpenseTrackerRepo.java
│       │       │       ├── service/
│       │       │       │   ├── ExpenseTrackerService.java
│       │       │       │   └── ExpenseTrackerServiceImpl.java
│       │       │       └── ExpensetrackerApplication.java
│       │       │
│       │       └── resources/
│       │           └── application.properties
│       │
│       ├── pom.xml
│       ├── mvnw
│       └── mvnw.cmd
│
└── expense-tracker-frontend/
    ├── src/
    │   ├── api/
    │   │   ├── axiosInstance.js
    │   │   └── expenseApi.js
    │   ├── components/
    │   │   ├── ExpenseForm.jsx
    │   │   └── Navbar.jsx
    │   ├── pages/
    │   │   ├── CreateExpensePage.jsx
    │   │   ├── EditExpensePage.jsx
    │   │   ├── ExpenseDetailPage.jsx
    │   │   └── ExpenseListPage.jsx
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    │
    ├── package.json
    └── vite.config.js
```

## 🔌 REST API Endpoints

**Base URL:** `http://localhost:7777/expense`

| HTTP Method | Endpoint | Description |
|---|---|---|
| `POST` | `/create` | Create a new expense |
| `GET` | `/getExpenses` | Retrieve all expenses |
| `GET` | `/getExpense/{expenseId}` | Retrieve an expense by ID |
| `GET` | `/getExpense/cat/{category}` | Retrieve expenses by category |
| `PUT` | `/update/{expenseId}` | Update an existing expense |
| `DELETE` | `/del/{expenseId}` | Delete an expense |
| `GET` | `/hello` | Check the backend response |

## ⚙️ Installation and Setup

### 1️⃣ Prerequisites

Make sure the following software is installed:

- Java Development Kit (JDK 25)
- Node.js and npm
- MySQL Server
- Maven (or use the included Maven Wrapper)
- Visual Studio Code or IntelliJ IDEA

### 2️⃣ Clone the Repository

```bash
git clone https://github.com/Rakeshcodes7/Expense-Tracker.git
```

Navigate to the project directory:

```bash
cd Expense-Tracker
```

### 3️⃣ Configure the MySQL Database

Create a database in MySQL:

```sql
CREATE DATABASE Bootstrap;
```

Configure the database connection in the backend `application.properties` file.

For security, provide your database password through an environment variable instead of committing credentials to GitHub.

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/Bootstrap
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}
```

Set the environment variable before starting the backend.

**Windows PowerShell:**

```powershell
$env:DB_PASSWORD="your_mysql_password"
```

### 4️⃣ Run the Backend

Open a terminal and navigate to the backend directory:

```bash
cd expencetracker/expencetracker
```

Run the Spring Boot application:

**Windows:**

```bash
.\mvnw.cmd spring-boot:run
```

The backend runs at:

```text
http://localhost:7777
```

### 5️⃣ Run the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd expense-tracker-frontend
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

## 🧭 Frontend Routes

| Route | Purpose |
|---|---|
| `/` | View and filter expenses |
| `/create` | Create a new expense |
| `/expense/:expenseId` | View an individual expense |
| `/edit/:expenseId` | Edit an existing expense |

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Building RESTful APIs using Spring Boot.
- Developing frontend components using React.
- Connecting frontend applications with backend APIs using Axios.
- Performing CRUD operations.
- Integrating MySQL with Spring Data JPA and Hibernate.
- Organizing backend code using Controller, Service, and Repository layers.
- Managing frontend routing with React Router DOM.
- Working with Git and GitHub for version control.

## 👨‍💻 Author

**Rakesh Aavuladhoddi**

Java Full Stack Developer | Java | Spring Boot | React | MySQL

- GitHub: [Rakeshcodes7](https://github.com/Rakeshcodes7)
- Repository: [Expense Tracker](https://github.com/Rakeshcodes7/Expense-Tracker)

---

<p align="center">
  ⭐ If you find this project useful, consider giving it a star!
</p>
