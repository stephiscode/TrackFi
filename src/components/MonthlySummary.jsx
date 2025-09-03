import { useEffect, useState } from "react";
import { getTransactions } from "../api/trackfiApi";

function MonthlySummary() {
  const [monthlyData, setMonthlyData] = useState({});

  useEffect(() => {
    const loadMonthly = async () => {
      const data = await getTransactions();

     
      const grouped = data.reduce((acc, tx) => {
        const date = new Date(tx.date);
        const monthYear = date.toLocaleString("default", {
          month: "long",
          year: "numeric",
        });

        if (!acc[monthYear]) {
          acc[monthYear] = { income: 0, expense: 0 };
        }

        if (tx.type === "Income") {
          acc[monthYear].income += Number(tx.amount);
        } else {
          acc[monthYear].expense += Number(tx.amount);
        }

        return acc;
      }, {});

      setMonthlyData(grouped);
    };

    loadMonthly();
  }, []);

  return (
    <div className="min-h-screen bg-emerald-400 py-10">
      <div className="w-full max-w-4xl mx-auto bg-white rounded-lg shadow p-6 mb-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Monthly Summary</h3>
        <div className="space-y-4">
          {Object.keys(monthlyData).map((month) => {
            const { income, expense } = monthlyData[month];
            const balance = income - expense;

            return (
              <div
                key={month}
                className="bg-emerald-100 rounded-lg shadow p-4 flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold text-gray-800">{month}</p>
                  <p className="text-sm text-gray-500">
                    Income:{" "}
                    <span className="text-green-600 font-bold">₦{income}</span>
                  </p>
                  <p className="text-sm text-gray-500">
                    Expense:{" "}
                    <span className="text-red-600 font-bold">₦{expense}</span>
                  </p>
                </div>
                <div>
                  <p
                    className={`font-bold text-lg ${
                      balance >= 0 ? "text-green-700" : "text-red-700"
                    }`}
                  >
                    Balance: ₦{balance}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default MonthlySummary;
