import React, { createContext, useState, useEffect, useContext, useCallback } from "react";
import { getTransactionsApi, addTransactionApi, deleteTransactionApi } from "../api/transactionApi";
import AuthContext from "./AuthContext";

const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
  const { token } = useContext(AuthContext);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const getTransactions = useCallback(async () => {
    if (!token) return;
    try {
      setLoading(true);
      const data = await getTransactionsApi(token);
      setTransactions(data);
    } catch (err) {
      console.error("Error fetching transactions:", err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    getTransactions();
  }, [getTransactions]);
  const addTransaction = async (tx) => {
    try {
      const newTx = await addTransactionApi(tx, token);
      setTransactions((prev) => [...prev, newTx]);
    } catch (err) {
      console.error("Error adding transaction:", err);
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await deleteTransactionApi(id, token);
      setTransactions((prev) => prev.filter((tx) => tx._id !== id));
    } catch (err) {
      console.error("Error deleting transaction:", err);
    }
  };

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        loading,
        getTransactions,
        addTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

export default TransactionContext;
