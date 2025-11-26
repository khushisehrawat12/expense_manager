import { useEffect, useState } from "react";

export default function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [amount, setAmount] = useState("");
  const [title, setTitle] = useState("");
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  // Save expenses to localStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Save dark mode preference
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const addExpense = () => {
    if (!title || !amount) return;

    const newExpense = {
      id: Date.now(),
      title,
      amount: parseFloat(amount),
    };

    setExpenses([...expenses, newExpense]);
    setTitle("");
    setAmount("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white p-6 transition">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Expense Manager</h1>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 rounded bg-gray-800 dark:bg-white dark:text-black text-white"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Add Expense Section */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded shadow w-full max-w-md mx-auto mb-6">
        <h2 className="text-lg font-semibold mb-4">Add Expense</h2>

        <input
          className="w-full p-2 mb-2 rounded border dark:bg-gray-700"
          placeholder="Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          className="w-full p-2 mb-2 rounded border dark:bg-gray-700"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button
          onClick={addExpense}
          className="bg-blue-600 text-white px-4 py-2 rounded w-full"
        >
          Add Expense
        </button>
      </div>

      {/* Expense List */}
      <div className="max-w-xl mx-auto">
        <h2 className="text-xl font-semibold mb-3">Your Expenses</h2>

        {expenses.length === 0 ? (
          <p className="text-gray-500">No expenses added yet.</p>
        ) : (
          expenses.map((exp) => (
            <div
              key={exp.id}
              className="flex justify-between bg-white dark:bg-gray-800 p-3 rounded shadow mb-2"
            >
              <span>{exp.title}</span>
              <div className="flex items-center gap-4">
                <span className="font-semibold">${exp.amount}</span>
                <button
                  onClick={() => deleteExpense(exp.id)}
                  className="text-red-500 font-bold"
                >
                  X
                </button>
              </div>
            </div>
          ))
        )}

        {/* Total */}
        <div className="text-lg font-bold mt-6">
          Total: <span className="text-blue-600">${total}</span>
        </div>
      </div>
    </div>
  );
}
