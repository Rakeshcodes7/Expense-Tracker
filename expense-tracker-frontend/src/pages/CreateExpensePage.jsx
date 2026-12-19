import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createExpense } from '../api/expenseApi';
import ExpenseForm from '../components/ExpenseForm.jsx';

function CreateExpensePage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleCreate = async (expenseData) => {
    setSubmitting(true);
    setError('');
    try {
      const created = await createExpense(expenseData);
      navigate('/', {
        state: {
          message: `Expense "${created.title}" created successfully (ID: ${created.expenseId}).`,
        },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          'Failed to create expense. Check that the backend server is running.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Add New Expense</h1>
          <p className="page-subtitle">
            Fill in the details below to create an expense record.
          </p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <ExpenseForm
        onSubmit={handleCreate}
        submitting={submitting}
        submitLabel="Create Expense"
      />
    </section>
  );
}

export default CreateExpensePage;
