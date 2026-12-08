"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

export default function CompaniesPage() {
  const router = useRouter();
  const [companies, setCompanies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("");

  const fetchCompanies = async () => {
    try {
      const res = await api.get("/crm/companies");
      setCompanies(res.data.data);
    } catch (err) {
      console.error("Failed to fetch companies", err);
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
    fetchCompanies();
  }, [router]);

  const handleAddCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/crm/companies", { name, industry });
      setName("");
      setIndustry("");
      fetchCompanies();
    } catch (err) {
      console.error("Failed to add company", err);
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-800">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8" style={{ color: '#1f2937' }}>
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-gray-800">Companies</h1>
            <button onClick={() => router.push('/dashboard')} className="text-blue-600 hover:underline text-sm font-medium">Back to Leads</button>
            <button onClick={() => router.push('/opportunities')} className="text-blue-600 hover:underline text-sm font-medium">Pipeline</button>
          </div>
        </div>

        {/* Add Company Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Add New Company</h2>
          <form onSubmit={handleAddCompany} className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" placeholder="Acme Corp" />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
              <input type="text" value={industry} onChange={(e) => setIndustry(e.target.value)} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" placeholder="Software" />
            </div>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition h-[42px]">Add</button>
          </form>
        </div>

        {/* Company List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">All Companies ({companies.length})</h2>
          <div className="flex flex-col gap-3">
            {companies.map((company) => (
              <div key={company.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-800 text-lg">{company.name}</h3>
                <p className="text-sm text-gray-600">{company.industry || 'No industry specified'}</p>
                {/* Display Contacts for this company */}
                <div className="mt-2 text-sm text-blue-600">
                  Contacts: {company.contacts?.length || 0}
                </div>
              </div>
            ))}
            {companies.length === 0 && <p className="text-gray-500">No companies found.</p>}
          </div>
        </div>

      </div>
    </div>
  );
}