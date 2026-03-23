"use client";
import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

interface Props {
  gastos: number;
  economias: number;
  investimentos: number;
}

export default function Chart({ gastos, economias, investimentos }: Props) {
  const total = gastos + economias + investimentos;

  const data = {
    labels: ["Gastos", "Economias", "Investimentos"],
    datasets: [
      {
        label: "Valor (R$)",
        data: [gastos, economias, investimentos],
        backgroundColor: ["#ef4444", "#10b981", "#3b82f6"],
        borderColor: ["#ffffff", "#ffffff", "#ffffff"],
        borderWidth: 3,
        hoverOffset: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#1f2937",
        titleFont: { size: 14, weight: "bold" as const },
        bodyFont: { size: 13 },
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: (context: { label: string; raw: number }) => {
            const value = context.raw;
            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
            return `R$ ${value.toLocaleString("pt-BR", { minimumFractionDigits: 2 })} (${percentage}%)`;
          },
        },
      },
    },
  };

  const items = [
    { label: "Gastos", value: gastos, color: "bg-red-500", textColor: "text-red-600" },
    { label: "Economias", value: economias, color: "bg-emerald-500", textColor: "text-emerald-600" },
    { label: "Investimentos", value: investimentos, color: "bg-blue-500", textColor: "text-blue-600" },
  ];

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
        </svg>
        <h3 className="text-base font-semibold text-gray-800">Distribuição Financeira</h3>
      </div>

      {total === 0 ? (
        <div className="flex flex-col items-center justify-center py-8">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
            </svg>
          </div>
          <p className="text-sm text-gray-500">Sem dados para exibir</p>
        </div>
      ) : (
        <>
          {/* <div className="relative h-48 mb-4">
           <Pie data={data} options={options} />
          </div> */}

          <div className="space-y-3">
            {items.map((item) => {
              const percentage = total > 0 ? (item.value / total) * 100 : 0;
              return (
                <div key={item.label} className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${item.color}`} />
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-700">{item.label}</span>
                      <span className={`text-sm font-semibold ${item.textColor}`}>
                        R$ {item.value.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full transition-all duration-500`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
