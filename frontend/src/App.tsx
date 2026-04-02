import { useState } from "react";
import RoutesTab from "./RoutesTab";
import CompareTab from "./CompareTab";
import BankingTab from "./BankingTab";
import PoolingTab from "./PoolingTab";

function App() {
  const [tab, setTab] = useState("routes");

  const tabs = ["routes", "compare", "banking", "pooling"];

  return (
    <div className="min-h-screen bg-gray-900 text-white flex justify-center items-start pt-10">
      <div className="w-full max-w-4xl">
        {/* 🚢 Title */}
        <h1 className="text-4xl font-bold mb-8 text-center">
          🚢 FuelEU Dashboard
        </h1>

        {/* 🔘 Tabs */}
        <div className="flex justify-center flex-wrap gap-4 mb-8">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-xl font-medium transition ${
                tab === t
                  ? "bg-blue-500 shadow-md scale-105"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
            >
              {t.toUpperCase()}
            </button>
          ))}
        </div>

        {/* 📦 Content Card */}
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg shadow-blue-500/10">
          {tab === "routes" && <RoutesTab />}
          {tab === "compare" && <CompareTab />}
          {tab === "banking" && <BankingTab />}
          {tab === "pooling" && <PoolingTab />}
        </div>
      </div>
    </div>
  );
}

export default App;
