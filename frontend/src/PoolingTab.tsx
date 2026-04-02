import { useState } from "react";

export default function PoolingTab() {
  const [result, setResult] = useState<any>(null);

  const handlePool = async () => {
    const res = await fetch("http://localhost:3000/pools", {
      method: "POST",
    });
    const data = await res.json();
    setResult(data);
  };

  return (
    <div>
      <button
        onClick={handlePool}
        className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition"
      >
        Create Pool
      </button>

      {result && (
        <pre className="mt-4 bg-gray-800 p-4">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
