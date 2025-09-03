// Fake API using localStorage (no backend)

const STORAGE_KEY = "trackfiTransactions";

// Load transactions
export const getTransactions = async () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

// Add a new transaction
export const addTransaction = async (transaction) => {
  const transactions = await getTransactions();
  const newTransaction = {
    id: Date.now(),
    ...transaction,
  };
  transactions.push(newTransaction);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  return newTransaction;
};

// Get summary (example: total income, expense, balance)
export const getSummary = async () => {
  const transactions = await getTransactions();
  let income = 0;
  let expense = 0;

  transactions.forEach((tx) => {
    if (tx.type === "Income") {
      income += Number(tx.amount);
    } else {
      expense += Number(tx.amount);
    }
  });

  return {
    income,
    expense,
    balance: income - expense,
    count: transactions.length,
  };
};


export const clearTransactions = async () => {
  localStorage.removeItem(STORAGE_KEY);
};
