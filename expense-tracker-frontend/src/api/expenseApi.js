import axiosInstance from './axiosInstance';

// GET http://localhost:7777/expense/getExpenses
export const getAllExpenses = async () => {
  const response = await axiosInstance.get('/getExpenses');
  return response.data;
};

// GET http://localhost:7777/expense/getExpense/{expenseId}
export const getExpenseById = async (expenseId) => {
  const response = await axiosInstance.get(`/getExpense/${expenseId}`);
  return response.data;
};

// GET http://localhost:7777/expense/getExpense/cat/{category}
export const getExpensesByCategory = async (category) => {
  const response = await axiosInstance.get(
    `/getExpense/cat/${encodeURIComponent(category)}`
  );
  return response.data;
};

// POST http://localhost:7777/expense/create
export const createExpense = async (expenseData) => {
  const response = await axiosInstance.post('/create', expenseData);
  return response.data;
};

// PUT http://localhost:7777/expense/update/{expenseId}
export const updateExpense = async (expenseId, expenseData) => {
  const response = await axiosInstance.put(`/update/${expenseId}`, expenseData);
  return response.data;
};

// DELETE http://localhost:7777/expense/del/{expenseId}
export const deleteExpense = async (expenseId) => {
  const response = await axiosInstance.delete(`/del/${expenseId}`);
  return response.data;
};

// GET http://localhost:7777/expense/hello
export const getHelloMessage = async () => {
  const response = await axiosInstance.get('/hello');
  return response.data;
};
