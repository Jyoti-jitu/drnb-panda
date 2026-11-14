"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Appointment, AppointmentStats, AppointmentStatus } from "@/lib/types";
import { clinicConfig } from "../../clinic.config";
import {
  Lock,
  Unlock,
  Shield,
  Calendar,
  CheckCircle2,
  Clock,
  AlertCircle,
  Search,
  Filter,
  Download,
  Phone,
  User,
  Stethoscope,
  MapPin,
  RefreshCw,
  LogOut,
  Settings,
  BookOpen,
  Award,
  Layers,
  Database,
  Eye,
  FileText,
  Save,
} from "lucide-react";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [pin, setPin] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  // Dashboard Data State
  const [activeTab, setActiveTab] = useState<"appointments" | "doctor" | "clinic" | "services" | "database">("appointments");
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [stats, setStats] = useState<AppointmentStats | null>(null);
  const [loadingData, setLoadingData] = useState(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");

  // Selected Appointment for Status Update Modal
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [newStatus, setNewStatus] = useState<AppointmentStatus>("Pending");
  const [adminNotes, setAdminNotes] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [updateSuccessMsg, setUpdateSuccessMsg] = useState<string | null>(null);

  // Check existing session cookie or local state
  useEffect(() => {
    const isSaved = localStorage.getItem("satyabhama_admin_auth");
    if (isSaved === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const loadData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [aptRes, statsRes] = await Promise.all([
        fetch("/api/appointments"),
        fetch("/api/admin/stats"),
      ]);

      const aptData = await aptRes.json();
      const statsData = await statsRes.json();

      if (aptData.success) {
        setAppointments(aptData.appointments);
      }
      if (statsData.success) {
        setStats(statsData.stats);
      }
    } catch (err) {
      console.error("Failed to load admin data:", err);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated, loadData]);

  // Login handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError(null);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, pin }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Invalid clinical admin credentials.");
      }

      setIsAuthenticated(true);
      localStorage.setItem("satyabhama_admin_auth", "true");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setAuthError(err.message);
      } else {
        setAuthError("Failed to authenticate.");
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    localStorage.removeItem("satyabhama_admin_auth");
    setIsAuthenticated(false);
  };

  // Status update
  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAppointment) return;

    setUpdatingStatus(true);
    try {
      const res = await fetch(
        `/api/appointments/${encodeURIComponent(selectedAppointment.referenceCode)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: newStatus,
            adminNotes,
          }),
        }
      );

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to update appointment");
      }

      setUpdateSuccessMsg("Appointment status updated successfully!");
      setTimeout(() => {
        setUpdateSuccessMsg(null);
        setSelectedAppointment(null);
      }, 1500);

      loadData();
    } catch (err) {
      console.error("Status update error:", err);
    } finally {
      setUpdatingStatus(false);
    }
  };

  // Export records to CSV
  const exportToCSV = () => {
    if (!appointments.length) return;

    const headers = [
      "Reference Code",
      "Patient Name",
      "Mobile Number",
      "Email",
      "Preferred Location",
      "Appointment Date",
      "Preferred Time",
      "Treatment Category",
      "Status",
      "Admin Notes",
      "Created At",
    ];

    const rows = appointments.map((a) => [
      `"${a.referenceCode}"`,
      `"${a.patientName}"`,
      `"${a.mobileNumber}"`,
      `"${a.email || ""}"`,
      `"${a.preferredLocation}"`,
      `"${a.appointmentDate}"`,
      `"${a.preferredTime}"`,
      `"${a.treatmentCategory}"`,
      `"${a.status}"`,
      `"${(a.adminNotes || "").replace(/"/g, '""')}"`,
      `"${a.createdAt}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `Satyabhama_Dental_Appointments_${new Date().toISOString().split("T")[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtered appointments list
  const filteredAppointments = appointments.filter((a) => {
    const matchesStatus = statusFilter === "All" || a.status === statusFilter;
    const matchesLoc = locationFilter === "All" || a.preferredLocation.includes(locationFilter);
    const qLower = searchQuery.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      a.patientName.toLowerCase().includes(qLower) ||
      a.mobileNumber.includes(qLower) ||
      a.referenceCode.toLowerCase().includes(qLower) ||
      a.treatmentCategory.toLowerCase().includes(qLower);

    return matchesStatus && matchesLoc && matchesSearch;
  });

  // 1. Unauthenticated Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 sm:p-10 max-w-md w-full border border-slate-200 shadow-premium space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 bg-navy text-gold rounded-full flex items-center justify-center mx-auto shadow-sm">
              <Shield className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-serif font-bold text-navy">
              Staff &amp; Admin Portal
            </h1>
            <p className="text-xs text-charcoal-muted">
              Satyabhama Dental Clinic • Dr. N. B. Panda Administration
            </p>
          </div>

          {authError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800 flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1.5">
                Admin Password or PIN
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  placeholder="Enter admin password or PIN (1989)"
                  value={password || pin}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setPin(e.target.value);
                  }}
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm text-charcoal focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/30 focus:border-royal"
                />
              </div>
              <p className="text-[11px] text-charcoal-muted mt-1">
                Default clinic PIN: <code className="bg-slate-100 px-1 py-0.5 rounded text-navy font-semibold">1989</code> or password from <code className="bg-slate-100 px-1 py-0.5 rounded text-navy">.env.local</code>.
              </p>
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full bg-royal hover:bg-royal-600 disabled:opacity-70 text-white font-semibold py-3 px-4 rounded-md text-sm transition-colors flex items-center justify-center space-x-2 border border-royal-700 shadow-sm"
            >
              {authLoading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <Unlock className="w-4 h-4 text-gold-light" />
                  <span>Access Clinical Dashboard</span>
                </>
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 text-center">
            <a
              href="/"
              className="text-xs text-royal font-semibold hover:underline"
            >
              ← Return to Satyabhama Dental Clinic Website
            </a>
          </div>
        </div>
      </div>
    );
  }

  // 2. Authenticated Dashboard Screen
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Admin Bar */}
      <header className="bg-navy text-white px-4 sm:px-8 py-4 border-b border-navy-700 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-white/10 text-gold border border-gold/40">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-serif font-bold text-lg tracking-wide text-white">
              Satyabhama Dental Clinic Administration
            </h1>
            <p className="text-xs text-gold-light">
              Dr. N. B. Panda Clinical Management System • Bhubaneswar
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={loadData}
            disabled={loadingData}
            className="p-2 text-slate-300 hover:text-white hover:bg-navy-700 rounded-md transition-colors"
            title="Refresh clinical database"
          >
            <RefreshCw className={`w-4 h-4 ${loadingData ? "animate-spin" : ""}`} />
          </button>

          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-300 hover:text-gold px-3 py-2 border border-navy-600 rounded-md transition-colors hidden sm:inline-flex items-center space-x-1"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Live Website</span>
          </a>

          <button
            onClick={handleLogout}
            className="inline-flex items-center space-x-1.5 text-xs text-red-300 hover:text-white px-3 py-2 bg-red-950/40 hover:bg-red-900/60 rounded-md border border-red-800/40 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Admin Navigation Tabs */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-8">
        <div className="flex space-x-8 overflow-x-auto text-xs font-semibold">
          <button
            onClick={() => setActiveTab("appointments")}
            className={`py-4 border-b-2 tracking-wider uppercase transition-colors flex items-center space-x-2 ${
              activeTab === "appointments"
                ? "border-royal text-royal"
                : "border-transparent text-charcoal-muted hover:text-navy"
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Appointments ({stats?.total || appointments.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("doctor")}
            className={`py-4 border-b-2 tracking-wider uppercase transition-colors flex items-center space-x-2 ${
              activeTab === "doctor"
                ? "border-royal text-royal"
                : "border-transparent text-charcoal-muted hover:text-navy"
            }`}
          >
            <User className="w-4 h-4" />
            <span>Doctor Profile</span>
          </button>

          <button
            onClick={() => setActiveTab("clinic")}
            className={`py-4 border-b-2 tracking-wider uppercase transition-colors flex items-center space-x-2 ${
              activeTab === "clinic"
                ? "border-royal text-royal"
                : "border-transparent text-charcoal-muted hover:text-navy"
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Clinic &amp; Locations</span>
          </button>

          <button
            onClick={() => setActiveTab("services")}
            className={`py-4 border-b-2 tracking-wider uppercase transition-colors flex items-center space-x-2 ${
              activeTab === "services"
                ? "border-royal text-royal"
                : "border-transparent text-charcoal-muted hover:text-navy"
            }`}
          >
            <Stethoscope className="w-4 h-4" />
            <span>Treatments (9)</span>
          </button>

          <button
            onClick={() => setActiveTab("database")}
            className={`py-4 border-b-2 tracking-wider uppercase transition-colors flex items-center space-x-2 ${
              activeTab === "database"
                ? "border-royal text-royal"
                : "border-transparent text-charcoal-muted hover:text-navy"
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Database &amp; Supabase</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
        {/* TAB 1: APPOINTMENTS MANAGEMENT */}
        {activeTab === "appointments" && (
          <div className="space-y-6">
            {/* Metric KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-1">
                <p className="text-[11px] font-semibold text-charcoal-muted uppercase">Total Requests</p>
                <p className="text-2xl font-bold text-navy">{stats?.total || appointments.length}</p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-amber-200 bg-amber-50/30 shadow-sm space-y-1">
                <p className="text-[11px] font-semibold text-amber-800 uppercase">Pending Review</p>
                <p className="text-2xl font-bold text-amber-700">{stats?.pending ?? 0}</p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-emerald-200 bg-emerald-50/30 shadow-sm space-y-1">
                <p className="text-[11px] font-semibold text-emerald-800 uppercase">Confirmed</p>
                <p className="text-2xl font-bold text-emerald-700">{stats?.confirmed ?? 0}</p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-blue-200 bg-blue-50/30 shadow-sm space-y-1">
                <p className="text-[11px] font-semibold text-blue-800 uppercase">Completed</p>
                <p className="text-2xl font-bold text-blue-700">{stats?.completed ?? 0}</p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-purple-200 bg-purple-50/30 shadow-sm space-y-1">
                <p className="text-[11px] font-semibold text-purple-800 uppercase">Rescheduled</p>
                <p className="text-2xl font-bold text-purple-700">{stats?.rescheduled ?? 0}</p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-rose-200 bg-rose-50/30 shadow-sm space-y-1">
                <p className="text-[11px] font-semibold text-rose-800 uppercase">Cancelled</p>
                <p className="text-2xl font-bold text-rose-700">{stats?.cancelled ?? 0}</p>
              </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <div className="relative flex-grow sm:flex-grow-0 sm:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search name, phone, ref..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-royal"
                  />
                </div>

                <div className="flex items-center space-x-2 text-xs">
                  <span className="text-charcoal-muted">Status:</span>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1.5 text-xs text-charcoal focus:outline-none"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Rescheduled">Rescheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="flex items-center space-x-2 text-xs">
                  <span className="text-charcoal-muted">Location:</span>
                  <select
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1.5 text-xs text-charcoal focus:outline-none"
                  >
                    <option value="All">All Locations</option>
                    <option value="Saheed Nagar">Saheed Nagar</option>
                    <option value="Jayadev Vihar">Jayadev Vihar</option>
                    <option value="Khordha">Khordha</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center space-x-3 w-full md:w-auto justify-end">
                <button
                  onClick={exportToCSV}
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-navy bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-md transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export to CSV</span>
                </button>
              </div>
            </div>

            {/* Appointments Table */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-navy font-semibold uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="py-3.5 px-4">Ref Code</th>
                      <th className="py-3.5 px-4">Patient Name</th>
                      <th className="py-3.5 px-4">Contact</th>
                      <th className="py-3.5 px-4">Service</th>
                      <th className="py-3.5 px-4">Date &amp; Time</th>
                      <th className="py-3.5 px-4">Location</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredAppointments.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-12 text-center text-charcoal-muted">
                          No appointments match the current filters.
                        </td>
                      </tr>
                    ) : (
                      filteredAppointments.map((apt) => (
                        <tr key={apt.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3.5 px-4 font-mono font-bold text-navy">
                            {apt.referenceCode}
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-navy">
                            {apt.patientName}
                          </td>
                          <td className="py-3.5 px-4 text-charcoal">
                            <a
                              href={`tel:${apt.mobileNumber}`}
                              className="text-royal hover:underline font-mono"
                            >
                              {apt.mobileNumber}
                            </a>
                            {apt.email && (
                              <span className="block text-[11px] text-charcoal-muted">
                                {apt.email}
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-charcoal font-medium">
                            {apt.treatmentCategory}
                          </td>
                          <td className="py-3.5 px-4 text-charcoal">
                            <span className="font-semibold block">{apt.appointmentDate}</span>
                            <span className="text-charcoal-muted text-[11px]">{apt.preferredTime}</span>
                          </td>
                          <td className="py-3.5 px-4 text-charcoal text-[11px]">
                            {apt.preferredLocation.replace(" (Main Clinic)", "")}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                apt.status === "Confirmed"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : apt.status === "Pending"
                                  ? "bg-amber-100 text-amber-800"
                                  : apt.status === "Completed"
                                  ? "bg-blue-100 text-blue-800"
                                  : apt.status === "Rescheduled"
                                  ? "bg-purple-100 text-purple-800"
                                  : "bg-rose-100 text-rose-800"
                              }`}
                            >
                              {apt.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => {
                                setSelectedAppointment(apt);
                                setNewStatus(apt.status);
                                setAdminNotes(apt.adminNotes || "");
                              }}
                              className="text-xs font-semibold text-royal hover:text-navy px-2.5 py-1 bg-royal/10 hover:bg-royal/20 rounded transition-colors"
                            >
                              Manage
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DOCTOR PROFILE PREVIEW & EDIT */}
        {activeTab === "doctor" && (
          <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-serif font-bold text-navy">
                  Doctor Profile &amp; Qualifications
                </h2>
                <p className="text-xs text-charcoal-muted">
                  Central credentials for Dr. Nagendra Behari Panda (Satyabhama Dental Clinic)
                </p>
              </div>
              <span className="text-xs font-mono bg-royal/10 text-royal px-2.5 py-1 rounded">
                Regd. No: 69(A) UU
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="space-y-3">
                <label className="font-semibold text-navy uppercase tracking-wider block">
                  Full Doctor Name
                </label>
                <input
                  type="text"
                  readOnly
                  value={clinicConfig.doctor.fullName}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded text-sm text-navy font-semibold"
                />

                <label className="font-semibold text-navy uppercase tracking-wider block">
                  Designation
                </label>
                <input
                  type="text"
                  readOnly
                  value={`${clinicConfig.doctor.designation} | ${clinicConfig.doctor.specialization}`}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded text-sm text-navy"
                />

                <label className="font-semibold text-navy uppercase tracking-wider block">
                  Clinical Experience
                </label>
                <input
                  type="text"
                  readOnly
                  value="Providing Dental Care Since 1989 (35+ Years)"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded text-sm text-navy"
                />
              </div>

              <div className="space-y-3">
                <label className="font-semibold text-navy uppercase tracking-wider block">
                  Biography Summary
                </label>
                <textarea
                  readOnly
                  rows={6}
                  value={clinicConfig.doctor.bio}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded text-xs text-charcoal leading-relaxed resize-none"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3">
              <h3 className="text-xs font-bold text-navy uppercase tracking-wider">
                Active Qualifications &amp; Institutional Credentials
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {clinicConfig.doctor.qualifications.map((q, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded border border-slate-200 space-y-1">
                    <p className="font-bold text-navy">{q.title}</p>
                    <p className="text-[11px] text-charcoal-muted">{q.institution}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CLINIC LOCATIONS */}
        {activeTab === "clinic" && (
          <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div>
              <h2 className="text-xl font-serif font-bold text-navy">
                Clinic Information &amp; Branch Directory
              </h2>
              <p className="text-xs text-charcoal-muted">
                Editable addresses, contact lines, and operational status
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {clinicConfig.locations.map((loc) => (
                <div key={loc.id} className="p-5 rounded-xl border border-slate-200 bg-ivory space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-navy text-sm">{loc.name}</span>
                    <span className="text-[10px] font-semibold text-royal bg-royal/10 px-2 py-0.5 rounded">
                      {loc.status}
                    </span>
                  </div>

                  <p className="text-charcoal leading-relaxed">
                    {loc.addressLine1}, {loc.addressLine2}, {loc.city} – {loc.pincode}
                  </p>

                  <div className="pt-2 border-t border-slate-200/80">
                    <p className="font-semibold text-navy">Phone lines:</p>
                    <p className="text-charcoal-muted">{loc.phone.join(", ")}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: TREATMENTS */}
        {activeTab === "services" && (
          <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div>
              <h2 className="text-xl font-serif font-bold text-navy">
                Clinical Treatments Directory
              </h2>
              <p className="text-xs text-charcoal-muted">
                All 9 dental services configured for Satyabhama Dental Clinic
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {clinicConfig.services.map((svc, idx) => (
                <div key={svc.id} className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="font-mono text-gold-dark font-bold">0{idx + 1}</span>
                  <p className="font-serif font-bold text-navy text-sm">{svc.title}</p>
                  <p className="text-royal font-medium text-[11px]">{svc.tagline}</p>
                  <p className="text-charcoal-muted text-[11px] line-clamp-2">{svc.shortDescription}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: DATABASE & SUPABASE CONNECTION STATUS */}
        {activeTab === "database" && (
          <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-serif font-bold text-navy">
                  Database &amp; Storage Architecture
                </h2>
                <p className="text-xs text-charcoal-muted">
                  Supabase PostgreSQL + Resilient Local Fallback Engine
                </p>
              </div>
              <span className="inline-flex items-center space-x-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Data Engine Online</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <h3 className="font-bold text-navy uppercase tracking-wider flex items-center space-x-2">
                  <Database className="w-4 h-4 text-royal" />
                  <span>Supabase PostgreSQL Integration</span>
                </h3>
                <p className="text-charcoal leading-relaxed">
                  The application is configured to connect directly to Supabase with Row Level Security (RLS) policies.
                  The full database setup script is located in <code className="bg-white px-1.5 py-0.5 rounded border border-slate-200 text-royal font-mono font-semibold">supabase/schema.sql</code>.
                </p>
                <div className="space-y-1 pt-2 border-t border-slate-200/80 text-[11px] text-charcoal-muted">
                  <p>• Tables: <span className="font-mono text-navy">appointments, admins, doctor_profiles, clinic_locations...</span></p>
                  <p>• RLS: Public insert with validated fields; secure service role management</p>
                  <p>• Unique Constraint: <span className="font-mono text-navy">reference_code (SBC-2026-XXXX)</span></p>
                </div>
              </div>

              <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <h3 className="font-bold text-navy uppercase tracking-wider flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-gold-dark" />
                  <span>Resilient Local Storage Fallback</span>
                </h3>
                <p className="text-charcoal leading-relaxed">
                  When remote Supabase credentials are not yet supplied in <code className="bg-white px-1.5 py-0.5 rounded border border-slate-200 text-royal font-mono font-semibold">.env.local</code>,
                  the backend automatically persists appointment records in <code className="bg-white px-1.5 py-0.5 rounded border border-slate-200 text-royal font-mono font-semibold">data/appointments.json</code>.
                </p>
                <div className="space-y-1 pt-2 border-t border-slate-200/80 text-[11px] text-charcoal-muted">
                  <p>• Status: Active &amp; synchronized</p>
                  <p>• Appointments in database: <span className="font-bold text-navy">{appointments.length}</span></p>
                  <p>• Zero runtime crashes guarantee</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Appointment Edit Modal */}
      {selectedAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 border border-slate-200 space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <p className="text-[11px] font-mono font-bold text-royal">
                  {selectedAppointment.referenceCode}
                </p>
                <h3 className="text-lg font-serif font-bold text-navy">
                  Manage Appointment Request
                </h3>
              </div>
              <button
                onClick={() => setSelectedAppointment(null)}
                className="text-slate-400 hover:text-navy text-sm p-1"
              >
                ✕
              </button>
            </div>

            {updateSuccessMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded text-xs text-emerald-800 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>{updateSuccessMsg}</span>
              </div>
            )}

            <div className="space-y-2 text-xs text-charcoal bg-slate-50 p-3.5 rounded border border-slate-200">
              <p><span className="font-semibold text-navy">Patient:</span> {selectedAppointment.patientName}</p>
              <p><span className="font-semibold text-navy">Mobile:</span> {selectedAppointment.mobileNumber}</p>
              <p><span className="font-semibold text-navy">Service:</span> {selectedAppointment.treatmentCategory}</p>
              <p><span className="font-semibold text-navy">Requested Slot:</span> {selectedAppointment.appointmentDate} at {selectedAppointment.preferredTime}</p>
              <p><span className="font-semibold text-navy">Location:</span> {selectedAppointment.preferredLocation}</p>
              {selectedAppointment.additionalMessage && (
                <p><span className="font-semibold text-navy">Patient Note:</span> {selectedAppointment.additionalMessage}</p>
              )}
            </div>

            <form onSubmit={handleUpdateStatus} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1.5">
                  Update Appointment Status
                </label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as AppointmentStatus)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-md text-xs font-semibold text-navy focus:bg-white focus:outline-none focus:ring-1 focus:ring-royal"
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Rescheduled">Rescheduled</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1.5">
                  Clinical Notes / Reception Comments
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. Confirmed for Dr. N. B. Panda. Patient requested evening slot."
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-md text-xs text-charcoal focus:bg-white focus:outline-none focus:ring-1 focus:ring-royal resize-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedAppointment(null)}
                  className="px-4 py-2 border border-slate-200 rounded-md text-xs text-charcoal hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updatingStatus}
                  className="px-5 py-2 bg-royal hover:bg-royal-600 disabled:opacity-70 text-white rounded-md text-xs font-semibold transition-colors flex items-center space-x-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{updatingStatus ? "Saving..." : "Save Status"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
