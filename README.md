Expense Tracker
A full-stack web application for recording, organizing, and managing
everyday expenses. The application uses React for the frontend,
Java and Spring Boot for the backend REST API, and MySQL for
data persistence.

The project demonstrates how a frontend application communicates with a
backend service and performs CRUD (Create, Read, Update, and Delete)
operations on a relational database.
Features
- Create expenses with details such as title, description, amount,
  category, payment mode, date, merchant, and location.
- View all expenses in a structured list.
- View expense details using an individual expense record.
- Filter expenses by category.
- Update expenses when information changes.
- Delete expenses with a confirmation prompt.
- View expense summary information, including the record count and
  total amount for the displayed list.
- User feedback states for loading, success, empty results, and
  errors.
- REST API integration between the React frontend and Spring Boot
  backend using Axios.
Technology Stack
  Layer                        Technologies
  Frontend                     React 18, JavaScript, HTML5, CSS3
Frontend tooling             Vite
Routing                      React Router DOM
HTTP client                  Axios
Backend                      Java 25, Spring Boot 4.2
Persistence                  Spring Data JPA, Hibernate
Database                     MySQL
Build tool                   Maven
Supporting libraries/tools   Lombok, Spring Boot DevTools
Application Architecture
The application follows a layered full-stack architecture:
1. React frontend -- Displays the user interface, forms, expense
   list, and expense details.
2. Axios -- Sends HTTP requests from the frontend to the backend.
3. REST controller -- Receives API requests and connects them to
   the service layer.
4. Service layer -- Handles the application's expense-management
   operations.
5. Spring Data JPA repository -- Performs database access.
6. MySQL database -- Stores the expense records.
Request flow
User
  |
  v
React Frontend
  |
  | HTTP requests (Axios)
  v
Spring Boot REST API
  |
  v
Controller
  |
  v
Service Layer
  |
  v
Spring Data JPA Repository
  |
  v
MySQL Database
Project Structure
Expense-Tracker/
├── expencetracker/
│   └── expencetracker/
│       ├── mvnw
│       ├── mvnw.cmd
│       ├── pom.xml
│       └── src/
│           └── main/
│               ├── java/com/rakesh/expensetracker/
│               │   ├── ExpensetrackerApplication.java
│               │   ├── controller/
│               │   │   └── ExpenseController.java
│               │   ├── model/
│               │   │   └── ExpenseTracker.java
│               │   ├── repo/
│               │   │   └── ExpenseTrackerRepo.java
│               │   └── service/
│               │       ├── ExpenseTrackerService.java
│               │       └── ExpenseTrackerServiceImpl.java
│               └── resources/
│                   └── application.properties
│
└── expense-tracker-frontend/
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── api/
        │   ├── axiosInstance.js
        │   └── expenseApi.js
        ├── components/
        │   ├── ExpenseForm.jsx
        │   └── Navbar.jsx
        ├── pages/
        │   ├── CreateExpensePage.jsx
        │   ├── EditExpensePage.jsx
        │   ├── ExpenseDetailPage.jsx
        │   └── ExpenseListPage.jsx
        ├── App.jsx
        ├── index.css
        └── main.jsx
REST API
The backend API base URL is:
http://localhost:7777/expense
  HTTP Method   Endpoint                       Description
  POST        /create                      Create a new expense
GET         /getExpenses                 Retrieve all expenses
GET         /getExpense/{expenseId}      Retrieve an expense by ID
GET         /getExpense/cat/{category}   Retrieve expenses by category
PUT         /update/{expenseId}          Update an existing expense
DELETE      /del/{expenseId}             Delete an expense
GET         /hello                       Check the backend response
Example expense request
The following is an example JSON payload for creating or updating an
expense:
{
  "title": "Lunch",
  "description": "Lunch with colleagues",
  "amount": 250.00,
  "category": "Food",
  "paymentMode": "UPI",
  "expenseDate": "2026-12-19",
  "merchantName": "Example Restaurant",
  "location": "Hyderabad"
}
The paymentMode value should match one of the values defined in the
backend PaymentMode enum.

Getting Started
Follow these steps to run the application locally.
Prerequisites
Make sure the following are installed:
- JDK 25
- MySQL Server
- Node.js and npm
- Git
1. Clone the repository
git clone https://github.com/Rakeshcodes7/Expense-Tracker.git
cd Expense-Tracker
2. Set up the MySQL database
Start MySQL and create the database:
CREATE DATABASE Bootstrap;
The backend entity is mapped to the expensetracker81 table. With
Hibernate schema update enabled, the table can be created or updated
when the backend starts.
3. Configure the backend database connection
Open the backend configuration file:
expencetracker/expencetracker/src/main/resources/application.properties
Configure the database connection using environment variables. The
relevant properties should look like this:
spring.application.name=expencetracker
server.port=7777

spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.datasource.url=${DB_URL:jdbc:mysql://localhost:3306/Bootstrap}
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
Set the environment variables for your local MySQL setup before starting
the backend. For example, in Windows PowerShell:
$env:DB_PASSWORD="your_mysql_password"
You can also set DB_URL and DB_USERNAME if your local database
settings are different. Do not commit real database passwords, API keys,
or other secrets to GitHub.
4. Run the Spring Boot backend
Open a terminal and move to the backend directory:
cd expencetracker/expencetracker
Run the application on Windows:
.\mvnw.cmd spring-boot:run
On macOS or Linux:
./mvnw spring-boot:run
The backend starts at:
http://localhost:7777
The project includes Maven Wrapper scripts, so a separate Maven
installation is not required.
5. Configure and run the React frontend
Open a second terminal from the repository root:
cd expense-tracker-frontend
Create a .env file inside the expense-tracker-frontend directory
with:
VITE_API_BASE_URL=http://localhost:7777/expense
Install the frontend dependencies:
npm install
Start the Vite development server:
npm run dev
Open the frontend in your browser:
http://localhost:5173
The backend CORS configuration allows the local frontend origins
http://localhost:5173 and http://localhost:3000.
Frontend Routes
  Route                   Purpose
  /                     View and filter expenses
/create               Create a new expense
/expense/:expenseId   View an individual expense
/edit/:expenseId      Edit an existing expense
Author
Rakesh

GitHub: Rakeshcodes7
This project was built as a hands-on full-stack development project to
practise React UI development, REST API integration, Java backend
development, and relational database operations.
