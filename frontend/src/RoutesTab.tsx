import { useEffect, useState } from "react";

export default function RoutesTab() {
  const [routes, setRoutes] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:3000/routes")
      .then((res) => res.json())
      .then(setRoutes);
  }, []);

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-3xl">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Routes Overview
        </h2>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-600">
              <th className="p-3">Route</th>
              <th className="p-3">Fuel</th>
              <th className="p-3">GHG</th>
              <th className="p-3">Baseline</th>
            </tr>
          </thead>

          <tbody>
            {routes.map((r) => (
              <tr
                key={r.routeId}
                className="border-b border-gray-700 hover:bg-gray-700"
              >
                <td className="p-3">{r.routeId}</td>
                <td className="p-3">{r.fuelType}</td>
                <td className="p-3">{r.ghgIntensity}</td>
                <td className="p-3">{r.is_baseline ? "✅" : "❌"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
