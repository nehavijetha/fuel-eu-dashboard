import { useState } from "react";

export default function BankingTab() {
  const [result, setResult] = useState<any>(null);

  const handleBank = async () => {
    const res = await fetch("http://localhost:3000/banking/bank", {
      method: "POST",
    });
    const data = await res.json();
    setResult(data);
  };

  return (
    <div>
      <button
        onClick={handleBank}
        className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg transition"
      >
        Bank Surplus
      </button>

      {result && (
        <pre className="mt-4 bg-gray-800 p-4">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
