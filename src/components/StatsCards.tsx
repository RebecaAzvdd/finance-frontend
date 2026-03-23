import React from "react";

interface Props {
  title: string;
  value: number;
  color: string;
}

export default function StatsCard({ title, value, color }: Props) {
  return (
    <div className={`p-4 rounded shadow ${color} text-white flex flex-col justify-between`}>
      <span className="text-sm font-medium">{title}</span>
      <span className="text-2xl font-bold mt-2">R$ {value.toFixed(2)}</span>
    </div>
  );
}