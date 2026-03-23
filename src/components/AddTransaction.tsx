"use client"

import { useState } from "react"
import { api } from "@/src/services/api"
import { useAuth } from "@/src/hooks/useAuth"

interface Props {
  onAdd: () => void
}

export default function AddTransaction({ onAdd }: Props) {
  const { token } = useAuth()
  const [amount, setAmount] = useState("")
  const [type, setType] = useState("GASTO")
  const [category, setCategory] = useState("")
  const [description, setDescription] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!token) return

    setLoading(true)
    try {
      await api.post(
        "/transactions",
        { amount: Number(amount), type, category, description },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setAmount("")
      setCategory("")
      setDescription("")
      onAdd()
    } catch (err) {
      console.error(err)
      alert("Erro ao adicionar transação")
    } finally {
      setLoading(false)
    }
  }

  const typeColors: Record<string, string> = {
    GASTO: "bg-red-500",
    ECONOMIA: "bg-emerald-500",
    INVESTIMENTO: "bg-blue-500",
  }

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <div
          className={`rounded-xl p-2 transition-colors ${typeColors[type]}`}
        >
          <svg
            className="h-5 w-5 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
        </div>
        <h3 className="text-base font-semibold text-gray-800">
          Nova Transação
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Valor */}
        <div>
          <label
            htmlFor="amount"
            className="mb-1.5 block text-xs font-medium text-gray-500"
          >
            Valor (R$)
          </label>
          <input
            id="amount"
            type="number"
            step="0.01"
            placeholder="0,00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 placeholder-gray-400 transition-all focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        {/* Tipo */}
        <div>
          <label className="mb-1.5 block text-xs font-medium text-gray-500">
            Tipo
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { value: "GASTO", label: "Gasto", color: "red" },
              { value: "ECONOMIA", label: "Economia", color: "emerald" },
              { value: "INVESTIMENTO", label: "Investir", color: "blue" },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setType(option.value)}
                className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  type === option.value
                    ? option.color === "red"
                      ? "bg-red-500 text-white shadow-lg shadow-red-500/30"
                      : option.color === "emerald"
                        ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
                        : "bg-blue-500 text-white shadow-lg shadow-blue-500/30"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Categoria */}
        <div>
          <label
            htmlFor="category"
            className="mb-1.5 block text-xs font-medium text-gray-500"
          >
            Categoria
          </label>
          <input
            id="category"
            type="text"
            placeholder="Ex: Alimentação, Lazer..."
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 placeholder-gray-400 transition-all focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        {/* Descrição */}
        <div>
          <label
            htmlFor="description"
            className="mb-1.5 block text-xs font-medium text-gray-500"
          >
            Descrição
          </label>
          <input
            id="description"
            type="text"
            placeholder="Descreva a transação..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 placeholder-gray-400 transition-all focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading || !amount}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 py-3 font-semibold text-white shadow-lg shadow-emerald-500/30 transition-all hover:shadow-xl hover:shadow-emerald-500/40 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
        >
          {loading ? (
            <>
              <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Adicionando...
            </>
          ) : (
            <>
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
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              Adicionar Transação
            </>
          )}
        </button>
      </form>
    </div>
  )
}
