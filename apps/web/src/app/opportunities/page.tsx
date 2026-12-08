"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

export default function OpportunitiesPage() {
  const router = useRouter();
  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOpportunities = async () => {
    try {
      const res = await api.get("/opportunities");
      setOpportunities(res.data.data);
    } catch (err) {
      console.error("Failed to fetch opportunities", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    fetchOpportunities();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  const handleStageChange = async (id: string, newStage: string) => {
    try {
      await api.patch(`/opportunities/${id}/stage`, { stage: newStage });
      fetchOpportunities(); // Refresh board to move the card
    } catch (err) {
      console.error("Failed to update stage", err);
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-800">Loading Opportunities...</div>;

  const columns = ["PROSPECTING", "PROPOSAL", "NEGOTIATION", "CLOSED_WON"];

  return (
    <div className="min-h-screen bg-gray-100 p-8" style={{ color: '#1f2937' }}>
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-gray-800">Sales Pipeline</h1>
            <button 
              onClick={() => router.push('/dashboard')} 
              className="text-blue-600 hover:underline text-sm font-medium"
            >
              Back to Leads
            </button>
          </div>
          <button 
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-medium transition"
          >
            Logout
          </button>
        </div>

        {/* Kanban Board */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {columns.map((col) => {
            const colOpportunities = opportunities.filter(o => o.stage === col);
            
            return (
              <div key={col} className="bg-gray-50 rounded-xl border border-gray-200 p-4 min-h-[500px]">
                <h2 className="font-bold text-gray-700 mb-4 flex justify-between items-center">
                  {col.replace('_', ' ')}
                  <span className="bg-gray-200 text-gray-600 text-xs py-1 px-2 rounded-full">
                    {colOpportunities.length}
                  </span>
                </h2>
                
                <div className="space-y-3">
                  {colOpportunities.map((opp) => (
                    <div key={opp.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition">
                      <h3 className="font-semibold text-gray-800">{opp.name}</h3>
                      <p className="text-sm text-gray-500 mt-1 font-medium">${opp.amount}</p>
                      
                      <select 
                        value={opp.stage} 
                        onChange={(e) => handleStageChange(opp.id, e.target.value)}
                        className="mt-3 w-full bg-gray-50 text-gray-700 border border-gray-300 text-xs rounded-md p-2 focus:outline-none cursor-pointer"
                      >
                        <option value="PROSPECTING">Prospecting</option>
                        <option value="PROPOSAL">Proposal</option>
                        <option value="NEGOTIATION">Negotiation</option>
                        <option value="CLOSED_WON">Closed Won</option>
                      </select>
                    </div>
                  ))}
                  {colOpportunities.length === 0 && (
                    <div className="text-center text-sm text-gray-400 py-6 border-2 border-dashed border-gray-200 rounded-lg">
                      No deals here
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}