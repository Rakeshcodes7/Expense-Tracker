import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  deleteExpense,
  getAllExpenses,
  getExpensesByCategory,
} from '../api/expenseApi';

const formatAmount = (amount) =>
  Number(amount || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

function ExpenseListPage() {
  const location = useLocation();
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState(
    location.state?.message || ''
  );
  const [categoryInput, setCategoryInput] = useState('');
  const [activeCategory, setActiveCategory] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const fetchExpenses = useCallback(async (category = '') => {
    setLoading(true);
    setError('');
    try {
      const data = category
        ? await getExpensesByCategory(category)
        : await getAllExpenses();
      setExpenses(Array.isArray(data) ? data : []);
      setActiveCategory(category);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          'Failed to load expenses. Make sure the Spring Boot server is running on port 7777.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  const totalAmount = useMemo(
    () => expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0),
    [expenses]
  );

  const handleCategorySearch = (event) => {
    event.preventDefault();
    const trimmed = categoryInput.trim();
    fetchExpenses(trimmed);
  };

  const handleResetFilter = () => {
    setCategoryInput('');
    fetchExpenses('');
  };

  const handleDelete = async (expenseId, title) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${title}" (ID: ${expenseId})?`
    );
    if (!confirmed) return;

    setDeletingId(expenseId);
    setError('');
    setSuccessMessage('');
    try {
      const responseText = await deleteExpense(expenseId);
      setExpenses((prev) =>
        prev.filter((item) => item.expenseId !== expenseId)
      );
      setSuccessMessage(
        typeof responseText === 'string' && responseText.trim()
          ? responseText.trim()
          : `Expense #${expenseId} deleted successfully.`
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          `Failed to delete expense #${expenseId}.`
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Expenses</h1>
          <p className="page-subtitle">
            Manage your expenses with Create, Read, Update, and Delete actions.
          </p>
        </div>
        <Link to="/create" className="btn btn-primary">
          + Add Expense
        </Link>
      </div>

      {successMessage && (
        <div className="alert alert-success">{successMessage}</div>
      )}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">
            {activeCategory ? `Records in "${activeCategory}"` : 'Total Records'}
          </div>
          <div className="stat-value">{expenses.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Amount</div>
          <div className="stat-value">{formatAmount(totalAmount)}</div>
        </div>
      </div>

      <form className="filter-bar" onSubmit={handleCategorySearch}>
        <input
          type="text"
          className="filter-input"
          placeholder="Filter by exact category (e.g. Food, Travel)..."
          value={categoryInput}
          onChange={(e) => setCategoryInput(e.target.value)}
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          Filter Category
        </button>
        {(activeCategory || categoryInput) && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleResetFilter}
            disabled={loading}
          >
            Show All
          </button>
        )}
      </form>

      <div className="table-wrapper">
        {loading ? (
          <div className="state-box">Loading expenses...</div>
        ) : expenses.length === 0 ? (
          <div className="state-box">
            <p>
              {activeCategory
                ? `No expenses found for category "${activeCategory}".`
                : 'No expenses found yet.'}
            </p>
            <Link to="/create" className="btn btn-primary btn-sm">
              Create your first expense
            </Link>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Payment Mode</th>
                <th>Date</th>
                <th>Merchant</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.expenseId}>
                  <td>#{expense.expenseId}</td>
                  <td>
                    <Link to={`/expense/${expense.expenseId}`}>
                      <strong>{expense.title}</strong>
                    </Link>
                  </td>
                  <td>
                    <span className="badge">{expense.category}</span>
                  </td>
                  <td className="amount-cell">
                    {formatAmount(expense.amount)}
                  </td>
                  <td>{expense.paymentMode || '—'}</td>
                  <td>{expense.expenseDate || '—'}</td>
                  <td>{expense.merchantName || '—'}</td>
                  <td>
                    <div className="actions-cell">
                      <Link
                        to={`/expense/${expense.expenseId}`}
                        className="btn btn-secondary btn-sm"
                      >
                        View
                      </Link>
                      <Link
                        to={`/edit/${expense.expenseId}`}
                        className="btn btn-secondary btn-sm"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        disabled={deletingId === expense.expenseId}
                        onClick={() =>
                          handleDelete(expense.expenseId, expense.title)
                        }
                      >
                        {deletingId === expense.expenseId
                          ? 'Deleting...'
                          : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}

export default ExpenseListPage;
