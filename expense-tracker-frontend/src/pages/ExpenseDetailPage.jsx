import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { deleteExpense, getExpenseById } from '../api/expenseApi';

const formatAmount = (amount) =>
  Number(amount || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

function ExpenseDetailPage() {
  const { expenseId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [expense, setExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const successMessage = location.state?.message || '';

  useEffect(() => {
    const loadExpense = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getExpenseById(expenseId);
        setExpense(data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            err.message ||
            `Could not load expense #${expenseId}.`
        );
      } finally {
        setLoading(false);
      }
    };

    loadExpense();
  }, [expenseId]);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete expense #${expenseId}?`
    );
    if (!confirmed) return;

    setDeleting(true);
    setError('');
    try {
      const responseText = await deleteExpense(expenseId);
      navigate('/', {
        state: {
          message:
            typeof responseText === 'string' && responseText.trim()
              ? responseText.trim()
              : `Expense #${expenseId} deleted successfully.`,
        },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          `Failed to delete expense #${expenseId}.`
      );
      setDeleting(false);
    }
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Expense Details</h1>
          <p className="page-subtitle">Record ID: #{expenseId}</p>
        </div>
      </div>

      {successMessage && (
        <div className="alert alert-success">{successMessage}</div>
      )}
      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="card state-box">Loading expense details...</div>
      ) : !expense ? (
        <div className="card state-box">
          <p>Expense not found.</p>
          <Link to="/" className="btn btn-secondary btn-sm">
            Back to Expenses
          </Link>
        </div>
      ) : (
        <div className="card detail-card">
          <div className="badge">{expense.category}</div>
          <h2 style={{ marginTop: '0.6rem', fontSize: '1.5rem' }}>
            {expense.title}
          </h2>
          <div className="detail-amount">{formatAmount(expense.amount)}</div>

          <div className="detail-grid">
            <div className="detail-item">
              <div className="detail-label">Payment Mode</div>
              <div className="detail-value">{expense.paymentMode || '—'}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Expense Date</div>
              <div className="detail-value">{expense.expenseDate || '—'}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Merchant Name</div>
              <div className="detail-value">{expense.merchantName || '—'}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Location</div>
              <div className="detail-value">{expense.location || '—'}</div>
            </div>
            <div className="detail-item full-width">
              <div className="detail-label">Description</div>
              <div className="detail-value">
                {expense.description || 'No description provided.'}
              </div>
            </div>
          </div>

          <div className="detail-actions">
            <Link to="/" className="btn btn-secondary">
              Back to List
            </Link>
            <div className="detail-actions-right">
              <Link
                to={`/edit/${expense.expenseId}`}
                className="btn btn-primary"
              >
                Edit
              </Link>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default ExpenseDetailPage;
