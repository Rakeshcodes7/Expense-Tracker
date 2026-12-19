import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getExpenseById, updateExpense } from '../api/expenseApi';
import ExpenseForm from '../components/ExpenseForm.jsx';

function EditExpensePage() {
  const { expenseId } = useParams();
  const navigate = useNavigate();
  const [expense, setExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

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

  const handleUpdate = async (expenseData) => {
    setSubmitting(true);
    setError('');
    try {
      const updated = await updateExpense(expenseId, expenseData);
      navigate(`/expense/${expenseId}`, {
        state: {
          message: `Expense "${updated.title}" updated successfully.`,
        },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          `Failed to update expense #${expenseId}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Edit Expense #{expenseId}</h1>
          <p className="page-subtitle">
            Update the fields below and save your changes.
          </p>
        </div>
      </div>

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
        <ExpenseForm
          initialValues={expense}
          onSubmit={handleUpdate}
          submitting={submitting}
          submitLabel="Update Expense"
        />
      )}
    </section>
  );
}

export default EditExpensePage;
