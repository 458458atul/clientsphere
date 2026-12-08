"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import Papa from "papaparse";

export default function DashboardPage() {
  const router = useRouter();
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Form States
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Import States
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const fetchLeads = async () => {
    try {
      const res = await api.get("/leads");
      setLeads(res.data.data);
    } catch (err) {
      console.error("Failed to fetch leads", err);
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
    fetchLeads();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  const handleAddLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      await api.post("/leads", { firstName, lastName, email });
      setFirstName("");
      setLastName("");
      setEmail("");
      fetchLeads();
    } catch (err: any) {
      setErrorMsg(err.response?.data?.message || "Failed to create lead");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await api.patch(`/leads/${id}/status`, { status: newStatus });
      fetchLeads();
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  // CSV Upload Handler
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setImportStatus("Processing CSV...");

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          const parsedLeads = results.data.map((row: any) => ({
            firstName: row.FirstName || row.firstName || 'Unknown',
            lastName: row.LastName || row.lastName || 'Unknown',
            email: row.Email || row.email || null,
            phone: row.Phone || row.phone || null,
          }));

          const res = await api.post("/import", { leads: parsedLeads });
          const { imported, duplicatesSkipped } = res.data.data;
          setImportStatus(`Import complete: ${imported} added, ${duplicatesSkipped} duplicates skipped.`);
          fetchLeads();
        } catch (err: any) {
          setImportStatus(`Import failed: ${err.response?.data?.message || 'Unknown error'}`);
        }
      },
      error: () => {
        setImportStatus("Error parsing CSV file.");
      }
    });
  };

  if (loading) return <div className="p-8 text-center text-gray-800">Loading Dashboard...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8" style={{ color: '#1f2937' }}>
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-wrap justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-200 gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <h1 className="text-2xl font-bold text-gray-800">ClientSphere</h1>
            <button 
              onClick={() => router.push('/opportunities')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition"
            >
              View Sales Pipeline
            </button>
            <button 
              onClick={() => router.push('/companies')}
              className="bg-gray-800 hover:bg-gray-900 text-white px-5 py-2 rounded-lg font-medium transition"
            >
              View Companies
            </button>
          </div>
          <button 
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-medium transition"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Add Lead Form */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Add New Lead</h2>
            
            {errorMsg && <div className="mb-4 text-red-500 text-sm">{errorMsg}</div>}

            <form onSubmit={handleAddLead} className="flex flex-col gap-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} required className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" placeholder="John" />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} required className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email (Optional)</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" placeholder="john@example.com" />
              </div>
              <button type="submit" disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition disabled:opacity-50 w-full mt-2">
                {isSubmitting ? "Adding..." : "Add Lead"}
              </button>
            </form>
          </div>

          {/* Import CSV Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Import Leads (CSV)</h2>
            <div className="flex flex-col items-center justify-center h-[200px] border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 hover:bg-gray-100 transition relative">
              <input 
                type="file" 
                accept=".csv" 
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <svg className="w-10 h-10 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
              <p className="text-sm text-gray-600 font-medium">Click to upload CSV file</p>
              <p className="text-xs text-gray-400 mt-1">Columns: FirstName, LastName, Email, Phone</p>
            </div>
            {importStatus && (
              <div className={`mt-4 p-3 rounded text-sm font-medium ${importStatus.includes('failed') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                {importStatus}
              </div>
            )}
          </div>
        </div>

        {/* Leads Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
            Your Leads ({leads.length})
          </h2>
          
          {leads.length === 0 ? (
            <p className="text-gray-500 py-4">No leads found. Add one above.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {leads.map((lead) => (
                <div key={lead.id} className="flex justify-between items-center bg-gray-50 p-4 rounded-lg border border-gray-200 hover:shadow-md transition">
                  <div>
                    <h3 className="font-semibold text-gray-800 text-lg">{lead.firstName} {lead.lastName}</h3>
                    <p className="text-sm text-gray-600 mt-1">{lead.email || 'No email provided'}</p>
                    <p className="text-sm font-semibold text-green-600 mt-1">Score: {lead.score}</p>
                  </div>
                  <select value={lead.status} onChange={(e) => handleStatusChange(lead.id, e.target.value)} className="bg-blue-50 text-blue-700 border border-blue-200 px-3 py-2 rounded-md text-sm font-bold uppercase focus:outline-none cursor-pointer">
                    <option value="NEW">NEW</option>
                    <option value="CONTACTED">CONTACTED</option>
                    <option value="QUALIFIED">QUALIFIED</option>
                    <option value="LOST">LOST</option>
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
}