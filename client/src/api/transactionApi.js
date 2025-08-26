import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getTransactionsApi = async (token) => {
  const res = await axios.get(`${API_URL}/api/transactions`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return Array.isArray(res.data) ? res.data : [];
};

export const addTransactionApi = async (tx, token) => {
  const res = await axios.post(`${API_URL}/api/transactions`, tx, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const deleteTransactionApi = async (id, token) => {
  await axios.delete(`${API_URL}/api/transactions/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};
