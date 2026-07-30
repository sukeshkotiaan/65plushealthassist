"use client";

import { useState, useEffect } from "react";

interface Stats {
  totalLeads: number;
  todayLeads: number;
  weekLeads: number;
  conversionRate: string;
  stateDistribution: { state: string; count: number }[];
  routingStats: Record<string, number>;
}

export default function AdminDashboard() {
  const [apiKey, setApiKey] = useState("");
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchStats = async (key: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/stats", {
        headers: { "x-api-key": key },
      });
      if (!res.ok) throw new Error("Invalid API key or server error");
      const data = await res.json();
      setStats(data);
      sessionStorage.setItem("admin_key", key);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load stats");
      setStats(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const saved = sessionStorage.getItem("admin_key");
    if (saved) {
      setApiKey(saved);
      fetchStats(saved);
    }
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="font-serif text-3xl font-bold text-navy-900 mb-6">Lead Dashboard</h1>

      <div className="flex gap-3 mb-8">
        <input
          type="password"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          placeholder="Admin API Key"
          className="flex-1 p-3 border-2 border-gray-300 rounded-lg"
        />
        <button
          onClick={() => fetchStats(apiKey)}
          disabled={loading || !apiKey}
          className="bg-navy-900 text-white px-6 py-3 rounded-lg font-bold disabled:opacity-50"
        >
          {loading ? "Loading..." : "Load Stats"}
        </button>
      </div>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      {stats && (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total Leads", value: stats.totalLeads },
              { label: "Today", value: stats.todayLeads },
              { label: "This Week", value: stats.weekLeads },
              { label: "Quality Rate (Turning 65)", value: stats.conversionRate },
            ].map((card) => (
              <div key={card.label} className="bg-white border border-gray-200 rounded-xl p-5">
                <p className="text-sm text-gray-500 mb-1">{card.label}</p>
                <p className="text-3xl font-bold text-navy-900">{card.value}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h2 className="font-serif font-bold text-navy-900 mb-4">State Distribution</h2>
              <div className="space-y-2">
                {stats.stateDistribution.map((s) => (
                  <div key={s.state} className="flex justify-between text-sm">
                    <span className="font-semibold">{s.state}</span>
                    <span className="text-gray-600">{s.count} leads</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h2 className="font-serif font-bold text-navy-900 mb-4">Routing Status</h2>
              <div className="space-y-2">
                {Object.entries(stats.routingStats).map(([status, count]) => (
                  <div key={status} className="flex justify-between text-sm">
                    <span className="font-semibold capitalize">{status.replace("_", " ")}</span>
                    <span className="text-gray-600">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
