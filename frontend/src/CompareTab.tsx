import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function CompareTab() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:3000/routes/comparison")
      .then((res) => res.json())
      .then(setData);
  }, []);

  return (
    <div className="flex flex-col items-center w-full">
      {/* TABLE */}
      <div className="w-full max-w-4xl mb-10">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          📊 Comparison
        </h2>

        <div className="bg-gray-800 rounded-xl p-4 shadow-lg">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-600 text-gray-300">
                <th className="p-3">Route</th>
                <th className="p-3">GHG</th>
                <th className="p-3">% Diff</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {data.map((r) => (
                <tr
                  key={r.routeId}
                  className="border-b border-gray-700 hover:bg-gray-700 transition"
                >
                  <td className="p-3 font-medium">{r.routeId}</td>
                  <td className="p-3">{r.ghgIntensity}</td>
                  <td className="p-3">{r.percentDiff}%</td>
                  <td className="p-3">
                    <span
                      className={
                        r.compliant ? "text-green-400" : "text-red-400"
                      }
                    >
                      {r.compliant ? "✔ Compliant" : "✖ Not Compliant"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CHART */}
      <div className="w-full max-w-4xl bg-gray-800 p-4 rounded-xl shadow-lg">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="routeId" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
            <Bar dataKey="ghgIntensity" fill="#4ade80" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
