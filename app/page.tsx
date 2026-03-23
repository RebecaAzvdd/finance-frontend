"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "../src/hooks/useAuth";
import { api } from "../src/services/api";

import Header from "../src/components/Header";
import DashboardCard from "../src/components/DashboardCard";
import Chart from "../src/components/Chart";
import AddTransaction from "../src/components/AddTransaction";
import TransactionTable from "../src/components/TransactionTable";
import FilterBar from "../src/components/FilterBar";

import {
  FaMoneyBillWave,
  FaPiggyBank,
  FaChartLine,
  FaWallet,
} from "react-icons/fa";

interface Transaction {
  id: string;
  type: string;
  amount: number;
  category?: string;
  description?: string;
  createdAt: string;
}

export default function DashboardPage() {
  const { token } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [month, setMonth] = useState("");
  const [type, setType] = useState("");

  const [gastos, setGastos] = useState(0);
  const [economias, setEconomias] = useState(0);
  const [investimentos, setInvestimentos] = useState(0);

  const fetchTransactions = async () => {
    if (!token) return;
    try {
      let res = await api.get("/transactions", {
        headers: { Authorization: `Bearer ${token}` },
      });
      let txs: Transaction[] = res.data;

      // Filtros
      if (month)
        txs = txs.filter(
          (tx) => new Date(tx.createdAt).getMonth() + 1 === Number(month),
        );
      if (type) txs = txs.filter((tx) => tx.type === type);

      setTransactions(txs);

      // Totais
      setGastos(
        Number(
          txs
            .filter((tx) => tx.type === "GASTO")
            .reduce((acc, tx) => acc + Number(tx.amount), 0),
        ),
      );

      setEconomias(
        Number(
          txs
            .filter((tx) => tx.type === "ECONOMIA")
            .reduce((acc, tx) => acc + Number(tx.amount), 0),
        ),
      );

      setInvestimentos(
        Number(
          txs
            .filter((tx) => tx.type === "INVESTIMENTO")
            .reduce((acc, tx) => acc + Number(tx.amount), 0),
        ),
      );
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [token, month, type]);

  const patrimonio = economias + investimentos - gastos;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <Header patrimonio={patrimonio} />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Título */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Dashboard
          </h1>
          <p className="text-gray-500">
            Acompanhe suas finanças em tempo real
          </p>
        </div>

     <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <DashboardCard
            title="Gastos"
            value={gastos}
            color="bg-gradient-to-br from-red-500 to-red-600"
            icon={
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            }
          />
          <DashboardCard
            title="Economias"
            value={economias}
            color="bg-gradient-to-br from-emerald-500 to-emerald-600"
            icon={
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            }
          />
          <DashboardCard
            title="Investimentos"
            value={investimentos}
            color="bg-gradient-to-br from-blue-500 to-blue-600"
            icon={
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            }
          />
          <DashboardCard
            title="Patrimônio"
            value={patrimonio}
            color="bg-gradient-to-br from-gray-700 to-gray-800"
            icon={
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
            }
          />
        </div>

      {/* Chart + Filters + AddTransaction */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Chart
          gastos={gastos}
          economias={economias}
          investimentos={investimentos}
        />
        <div className="flex flex-col gap-4">
          <FilterBar
            month={month}
            setMonth={setMonth}
            type={type}
            setType={setType}
          />
          <AddTransaction onAdd={fetchTransactions} />
        </div>
      </div>

      {/* Transaction Table */}
      <div className="p-6">
        <TransactionTable transactions={transactions} />
      </div>
      </main>
    </div>
  );
}
