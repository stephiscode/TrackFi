import { useState } from "react";
import { addTransaction } from "../api/trackfiApi";
import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom"; 

function AddTransaction() {
  const [form, setForm] = useState({
    amount: "",
    type: "Income",
    category: "",
    date: "",
    description: "",
  });

  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate(); 

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Number(form.amount) <= 0) {
      setMessage({ type: "error", text: "Amount must be greater than zero" });
      return;
    }

    setLoading(true);
    try {
      await addTransaction({ ...form, amount: Number(form.amount) });
      setMessage({ type: "success", text: "Transaction added successfully!" });
      setForm({ amount: "", type: "Income", category: "", date: "", description: "" });

      // Auto-clear message after 3 seconds
      setTimeout(() => setMessage({ type: "", text: "" }), 3000);
    } catch (err) {
      setMessage({
        type: "error",
        text: err.message || "Failed to add transaction",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen bg-emerald-600 flex flex-col items-center pt-16">
      <h2 className="text-3xl font-extrabold text-white tracking-wide mb-6 text-center drop-shadow-lg">
        Add <span className="text-emerald-200">Transaction</span>
      </h2>

      {message.text && (
        <div
          className={`mb-6 p-3 rounded flex items-center ${
            message.type === "success"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {message.type === "success" ? (
            <FaCheckCircle className="mr-2" />
          ) : (
            <FaExclamationCircle className="mr-2" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-4xl px-6">
        <div className="flex justify-between space-x-4">
          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            className="flex-1 p-2 border border-white-800 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className="w-40 p-2 border border-white-600 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </select>
        </div>

        <div className="flex justify-between space-x-4">
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            className="flex-1 p-2 border rounded border-white-600 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-40 p-2 border rounded border-white-600 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
        </div>

        <input
          type="text"
          name="description"
          placeholder="Description (optional)"
          value={form.description}
          onChange={handleChange}
          className="w-full p-2 border rounded border-white-600 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />

        <button
          type="submit"
          disabled={loading}
          className={`w-full p-2 rounded text-white font-bold transition ${
            loading ? "bg-gray-400" : "bg-gray-800 hover:bg-black"
          }`}
        >
          {loading ? "Adding..." : "Add Transaction"}
        </button>
      </form>

      
      <button
        onClick={() => navigate("/transactions")}
        className="mt-6 px-4 py-2 bg-white text-emerald-700 rounded shadow hover:bg-gray-100"
      >
        View Transactions
      </button>
    </div>
  );
}

export default AddTransaction;
