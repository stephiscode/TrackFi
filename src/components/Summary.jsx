import { useEffect, useState } from "react";
import { getSummary } from "../api/trackfiApi";

function Summary() {
  const [summary, setSummary] = useState({
    income: 0,
    expense: 0,
    balance: 0,
    count: 0,
  });

  useEffect(() => {
    const loadSummary = async () => {
      const data = await getSummary();
      setSummary(data);
    };
    loadSummary();
  }, []);

  return (
    <div className="mt-8 w-full max-w-4xl mx-auto bg-white rounded-lg shadow p-4">
      <h3 className="text-xl font-bold mb-4 text-gray-800">Summary</h3>
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="p-3 bg-green-100 rounded">
          <p className="font-bold text-green-600">Income</p>
          <p>₦{summary.income}</p>
        </div>
        <div className="p-3 bg-red-100 rounded">
          <p className="font-bold text-red-600">Expense</p>
          <p>₦{summary.expense}</p>
        </div>
        <div className="p-3 bg-emerald-100 rounded">
          <p className="font-bold text-emerald-600">Balance</p>
          <p>₦{summary.balance}</p>
        </div>
      </div>
      <p className="mt-4 text-gray-600 text-sm">Total Transactions: {summary.count}</p>
    </div>
  );
}

export default Summary;
