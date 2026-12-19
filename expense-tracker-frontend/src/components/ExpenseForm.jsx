import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const getToday = () => new Date().toISOString().split('T')[0];

const DEFAULT_FORM = {
  title: '',
  description: '',
  amount: '',
  category: '',
  paymentMode: 'UPI',
  expenseDate: getToday(),
  merchantName: '',
  location: '',
};

const CATEGORY_SUGGESTIONS = [
  'Food',
  'Travel',
  'Shopping',
  'Bills',
  'Entertainment',
  'Health',
  'Education',
  'Other',
];

const PAYMENT_MODES = [
  'UPI',
  'Cash',
  'Credit Card',
  'Debit Card',
  'Net Banking',
  'Wallet',
];

function ExpenseForm({ initialValues, onSubmit, submitting, submitLabel }) {
  const [formData, setFormData] = useState(DEFAULT_FORM);

  useEffect(() => {
    if (initialValues) {
      setFormData({
        title: initialValues.title ?? '',
        description: initialValues.description ?? '',
        amount: initialValues.amount ?? '',
        category: initialValues.category ?? '',
        paymentMode: initialValues.paymentMode ?? 'UPI',
        expenseDate: initialValues.expenseDate ?? getToday(),
        merchantName: initialValues.merchantName ?? '',
        location: initialValues.location ?? '',
      });
    }
  }, [initialValues]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      title: formData.title.trim(),
      description: formData.description.trim(),
      amount: parseFloat(formData.amount),
      category: formData.category.trim(),
      paymentMode: formData.paymentMode,
      expenseDate: formData.expenseDate,
      merchantName: formData.merchantName.trim(),
      location: formData.location.trim(),
    });
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Lunch at cafe"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount *</label>
          <input
            id="amount"
            name="amount"
            type="number"
            step="0.01"
            min="0.01"
            value={formData.amount}
            onChange={handleChange}
            placeholder="0.00"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <input
            id="category"
            name="category"
            type="text"
            list="category-options"
            value={formData.category}
            onChange={handleChange}
            placeholder="e.g. Food"
            required
          />
          <datalist id="category-options">
            {CATEGORY_SUGGESTIONS.map((cat) => (
              <option key={cat} value={cat} />
            ))}
          </datalist>
        </div>

        <div className="form-group">
          <label htmlFor="paymentMode">Payment Mode *</label>
          <select
            id="paymentMode"
            name="paymentMode"
            value={formData.paymentMode}
            onChange={handleChange}
            required
          >
            {PAYMENT_MODES.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
            {formData.paymentMode &&
              !PAYMENT_MODES.includes(formData.paymentMode) && (
                <option value={formData.paymentMode}>
                  {formData.paymentMode}
                </option>
              )}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="expenseDate">Expense Date *</label>
          <input
            id="expenseDate"
            name="expenseDate"
            type="date"
            value={formData.expenseDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="merchantName">Merchant Name</label>
          <input
            id="merchantName"
            name="merchantName"
            type="text"
            value={formData.merchantName}
            onChange={handleChange}
            placeholder="e.g. Blue Tokai"
          />
        </div>

        <div className="form-group full-width">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            name="location"
            type="text"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Hyderabad"
          />
        </div>

        <div className="form-group full-width">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            placeholder="Optional notes about this expense"
          />
        </div>
      </div>

      <div className="form-actions">
        <Link to="/" className="btn btn-secondary">
          Cancel
        </Link>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default ExpenseForm;
