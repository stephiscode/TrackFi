import { useEffect, useState } from "react";
import { getTransactions } from "../api/trackfiApi";
import Summary from "./Summary";
import { useNavigate } from "react-router-dom";

function TransactionList() {
  const [transactions, setTransactions] = useState([]);
  const navigate = useNavigate(); 

  useEffect(() => {
    const loadTransactions = async () => {
      const data = await getTransactions();
      setTransactions(data);
    };
    loadTransactions();
  }, []);

  return (
    <div className="min-h-screen bg-emerald-600 py-10 px-4">
      <div className="w-full max-w-4xl mx-auto">
       
        <div className="mb-8">
          <Summary />
          
          <div className="flex justify-center mt-4">
          <button
            onClick={() => navigate("/monthly-summary")}
            className="px-6 py-2 bg-white text-emerald-700 font-semibold rounded-lg shadow-md hover:bg-emerald-100 hover:scale-105 transition-transform"
          >
            📊 View Monthly Summary
          </button>
        </div>

        </div>

        
       
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-2xl font-bold mb-4 text-emerald-700">
            Transaction List
          </h3>

          {transactions.length === 0 ? (
            <p className="text-gray-500 text-center">No transactions yet.</p>
          ) : (
            <ul className="space-y-3">
              {transactions.map((tx) => (
                <li
                  key={tx.id}
                  className="p-4 border border-gray-200 rounded-lg flex justify-between items-start hover:shadow-md transition"
                >
                  <div>
                    <p className="font-semibold text-gray-800">{tx.category}</p>
                    <p className="text-sm text-gray-500">{tx.date}</p>
                    {tx.description && (
                      <p className="text-sm text-gray-600">
                        {tx.description}
                      </p>
                    )}
                  </div>
                  <p
                    className={`font-bold text-lg ${
                      tx.type === "Income"
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    {tx.type === "Income" ? "+" : "-"}₦{tx.amount}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default TransactionList;
