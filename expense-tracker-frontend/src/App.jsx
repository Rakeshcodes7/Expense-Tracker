import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ExpenseListPage from './pages/ExpenseListPage.jsx';
import CreateExpensePage from './pages/CreateExpensePage.jsx';
import EditExpensePage from './pages/EditExpensePage.jsx';
import ExpenseDetailPage from './pages/ExpenseDetailPage.jsx';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<ExpenseListPage />} />
          <Route path="/create" element={<CreateExpensePage />} />
          <Route path="/expense/:expenseId" element={<ExpenseDetailPage />} />
          <Route path="/edit/:expenseId" element={<EditExpensePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
