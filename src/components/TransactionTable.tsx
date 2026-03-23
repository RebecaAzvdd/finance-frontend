"use client"

interface Transaction {
  id: string
  type: string
  amount: number
  category?: string
  description?: string
  createdAt: string
}

interface Props {
  transactions: Transaction[]
}

export default function TransactionTable({ transactions }: Props) {
  const getTypeBadge = (type: string) => {
    const styles: Record<string, string> = {
      GASTO: "bg-red-100 text-red-700",
      ECONOMIA: "bg-emerald-100 text-emerald-700",
      INVESTIMENTO: "bg-blue-100 text-blue-700",
    }
    const labels: Record<string, string> = {
      GASTO: "Gasto",
      ECONOMIA: "Economia",
      INVESTIMENTO: "Investimento",
    }
    return (
      <span
        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles[type] || "bg-gray-100 text-gray-700"}`}
      >
        {labels[type] || type}
      </span>
    )
  }

  const getTypeIcon = (type: string) => {
    if (type === "GASTO") {
      return (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100">
          <svg
            className="h-4 w-4 text-red-600"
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
        </div>
      )
    }
    if (type === "ECONOMIA") {
      return (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
          <svg
            className="h-4 w-4 text-emerald-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </div>
      )
    }
    return (
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
        <svg
          className="h-4 w-4 text-blue-600"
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
      </div>
    )
  }

  if (transactions.length === 0) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
          <svg
            className="h-8 w-8 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <h3 className="mb-1 text-lg font-semibold text-gray-800">
          Nenhuma transação
        </h3>
        <p className="text-sm text-gray-500">
          Adicione sua primeira transação para começar.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div className="border-b border-gray-100 px-5 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg
              className="h-5 w-5 text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <h3 className="text-base font-semibold text-gray-800">
              Transações Recentes
            </h3>
          </div>
          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-500">
            {transactions.length}{" "}
            {transactions.length === 1 ? "item" : "itens"}
          </span>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                Data
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                Tipo
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                Categoria
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                Descrição
              </th>
              <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                Valor
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {transactions.map((tx) => (
              <tr
                key={tx.id}
                className="transition-colors hover:bg-gray-50"
              >
                <td className="px-5 py-4 text-sm text-gray-600">
                  {new Date(tx.createdAt).toLocaleDateString("pt-BR")}
                </td>
                <td className="px-5 py-4">{getTypeBadge(tx.type)}</td>
                <td className="px-5 py-4 text-sm text-gray-700">
                  {tx.category || (
                    <span className="text-gray-400">-</span>
                  )}
                </td>
                <td className="max-w-xs truncate px-5 py-4 text-sm text-gray-700">
                  {tx.description || (
                    <span className="text-gray-400">-</span>
                  )}
                </td>
                <td
                  className={`px-5 py-4 text-right text-sm font-semibold ${
                    tx.type === "GASTO"
                      ? "text-red-600"
                      : tx.type === "ECONOMIA"
                        ? "text-emerald-600"
                        : "text-blue-600"
                  }`}
                >
                  {tx.type === "GASTO" ? "-" : "+"} R${" "}
                  {Number(tx.amount).toLocaleString("pt-BR", {
                    minimumFractionDigits: 2,
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="divide-y divide-gray-100 md:hidden">
        {transactions.map((tx) => (
          <div key={tx.id} className="flex items-center gap-3 p-4">
            {getTypeIcon(tx.type)}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-gray-800">
                {tx.category || tx.type}
              </p>
              <p className="truncate text-xs text-gray-500">
                {tx.description ||
                  new Date(tx.createdAt).toLocaleDateString("pt-BR")}
              </p>
            </div>
            <div className="text-right">
              <p
                className={`text-sm font-semibold ${
                  tx.type === "GASTO"
                    ? "text-red-600"
                    : tx.type === "ECONOMIA"
                      ? "text-emerald-600"
                      : "text-blue-600"
                }`}
              >
                {tx.type === "GASTO" ? "-" : "+"} R${" "}
                {Number(tx.amount).toLocaleString("pt-BR", {
                  minimumFractionDigits: 2,
                })}
              </p>
              <p className="text-xs text-gray-400">
                {new Date(tx.createdAt).toLocaleDateString("pt-BR")}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
