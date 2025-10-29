"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ManageCandidatePage() {
  const router = useRouter();

  const [filterStage, setFilterStage] = useState("All");
  const [sortOrder, setSortOrder] = useState("none");

  // ===== DATA KANDIDAT (Kosongkan array ini kalau mau lihat "No Candidates Found") =====
  const candidates = [
    { name: "Aurelie Yukiko", match: 90, email: "aurelieyukiko@yahoo.com", phone: "082120908766", stage: "APPLIED", age: 25, experience: "Policy & Transformation", religion: "Islam", domicile: "Jakarta", gender: "Perempuan", salary: "6.000.000" },
    { name: "Dityo Hendyawan", match: 97, email: "dityohendyawan@yahoo.com", phone: "081184180678", stage: "APPLIED", age: 25, experience: "Policy & Transformation", religion: "Islam", domicile: "Jakarta", gender: "Perempuan", salary: "6.000.000" },
    { name: "Mira Workman", match: 94, email: "miraworkman@yahoo.com", phone: "081672007108", stage: "APPLIED", age: 25, experience: "Business Analyst", religion: "Islam", domicile: "Jakarta", gender: "Perempuan", salary: "6.000.000" },
    { name: "Paityn Culhane", match: 88, email: "paitynculhane@yahoo.com", phone: "081521500714", stage: "APPLIED", age: 25, experience: "Business Analyst", religion: "Islam", domicile: "Jakarta", gender: "Laki-laki", salary: "6.000.000" },
    { name: "Emerson Baptista", match: 80, email: "emersonbaptista@yahoo.com", phone: "081267008244", stage: "APPLIED", age: 25, experience: "Lead UX Designer", religion: "Islam", domicile: "Jakarta", gender: "Laki-laki", salary: "6.000.000" },
    { name: "Indra Zein", match: 78, email: "indrazein@yahoo.com", phone: "081181630568", stage: "APPLIED", age: 25, experience: "Lead UX Designer", religion: "Islam", domicile: "Jakarta", gender: "Laki-laki", salary: "6.000.000" },
    { name: "Joyce", match: 98, email: "joyce@yahoo.com", phone: "084288771015", stage: "APPLIED", age: 25, experience: "Lead UX Designer", religion: "Konghucu", domicile: "Jakarta", gender: "Laki-laki", salary: "6.000.000" },
    { name: "Eriberto", match: 95, email: "eriberto@yahoo.com", phone: "083862419121", stage: "APPLIED", age: 25, experience: "Lead UX Designer", religion: "Kristen", domicile: "Jakarta", gender: "Laki-laki", salary: "6.000.000" },
    { name: "Javon", match: 97, email: "javon@yahoo.com", phone: "083283445502", stage: "APPLIED", age: 25, experience: "Lead UX Designer", religion: "Kristen", domicile: "Jakarta", gender: "Laki-laki", salary: "6.000.000" },
    { name: "Emory", match: 87, email: "emory@yahoo.com", phone: "087188268367", stage: "APPLIED", age: 25, experience: "Lead UX Designer", religion: "Kristen", domicile: "Jakarta", gender: "Laki-laki", salary: "6.000.000" },
    { name: "Ella", match: 88, email: "ella@yahoo.com", phone: "088306913834", stage: "APPLIED", age: 25, experience: "Lead UX Designer", religion: "Islam", domicile: "Jakarta", gender: "Perempuan", salary: "6.000.000" },
    { name: "Sylvan", match: 83, email: "sylvan@yahoo.com", phone: "087752105228", stage: "APPLIED", age: 25, experience: "Lead UX Designer", religion: "Islam", domicile: "Jakarta", gender: "Laki-laki", salary: "6.000.000" },
    { name: "Shanna", match: 80, email: "shanna@yahoo.com", phone: "082962853842", stage: "APPLIED", age: 25, experience: "Lead UX Designer", religion: "Islam", domicile: "Jakarta", gender: "Laki-laki", salary: "6.000.000" },
    { name: "Kristian", match: 90, email: "kristian@yahoo.com", phone: "088308389744", stage: "APPLIED", age: 25, experience: "Lead UX Designer", religion: "Budha", domicile: "Jakarta", gender: "Laki-laki", salary: "6.000.000" },
    { name: "Gail", match: 92, email: "gail@yahoo.com", phone: "086301358216", stage: "APPLIED", age: 25, experience: "Lead UX Designer", religion: "Budha", domicile: "Jakarta", gender: "Perempuan", salary: "6.000.000" },
    { name: "Dan", match: 87, email: "dan@yahoo.com", phone: "086373611921", stage: "APPLIED", age: 25, experience: "Lead UX Designer", religion: "Hindu", domicile: "Jakarta", gender: "Laki-laki", salary: "6.000.000" },
    { name: "Granville", match: 89, email: "granville@yahoo.com", phone: "083629755709", stage: "APPLIED", age: 25, experience: "Lead UX Designer", religion: "Islam", domicile: "Jakarta", gender: "Perempuan", salary: "6.000.000" },
  ];

  // ===== FILTER & SORT =====
  const filteredCandidates =
    filterStage === "All"
      ? candidates
      : candidates.filter((c) => c.stage === filterStage);

  const sortedCandidates = [...filteredCandidates].sort((a, b) => {
    if (sortOrder === "high") return b.match - a.match;
    if (sortOrder === "low") return a.match - b.match;
    return 0;
  });

  return (
    <div className="min-h-screen bg-[#fafafa] font-sans p-8 relative animate-fade-in">
      {/* ======= Breadcrumb ======= */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => router.push("/dashboard")}
          className="text-[13px] px-3 py-[5px] bg-white border border-gray-200 rounded-md shadow-sm hover:bg-gray-50 transition"
        >
          Job list
        </button>
        <span className="text-gray-400">{">"}</span>
        <button className="text-[13px] px-3 py-[5px] bg-[#00A9C9] text-white rounded-md shadow-sm">
          Manage Candidate
        </button>
      </div>

      {/* ======= Job Title + Filter ======= */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-[17px] font-semibold text-gray-800">
          Front End Developer
        </h1>
        <div className="flex gap-3">
          <select
            value={filterStage}
            onChange={(e) => setFilterStage(e.target.value)}
            className="text-[13px] border border-gray-300 rounded-md px-3 py-[6px] text-gray-700 outline-none focus:ring-2 focus:ring-[#00A9C9]/30"
          >
            <option value="All">All Stages</option>
            <option value="APPLIED">Applied</option>
            <option value="INTERVIEW">Interview</option>
            <option value="HIRED">Hired</option>
            <option value="REJECTED">Rejected</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="text-[13px] border border-gray-300 rounded-md px-3 py-[6px] text-gray-700 outline-none focus:ring-2 focus:ring-[#00A9C9]/30"
          >
            <option value="none">Sort by Match Rate</option>
            <option value="high">Highest → Lowest</option>
            <option value="low">Lowest → Highest</option>
          </select>
        </div>
      </div>

      {/* ======= CONTENT ======= */}
      {sortedCandidates.length === 0 ? (
        // ===== EMPTY STATE =====
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm flex flex-col items-center justify-center py-28 transition-all animate-fade-in">
          <Image
            src="/no-candidate.png"
            alt="No Candidates"
            width={260}
            height={200}
            className="mb-6"
          />
          <h2 className="text-[14px] font-medium text-gray-800 mb-1">
            No candidates found
          </h2>
          <p className="text-[13px] text-gray-500">
            Share your job vacancies so that more candidates will apply.
          </p>
        </div>
      ) : (
        // ===== TABLE =====
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden animate-fade-in">
          <table className="w-full text-[13px] text-left border-collapse">
            <thead className="bg-gray-50 text-gray-600 uppercase">
              <tr>
                <th className="px-4 py-3 border-b">
                  <input type="checkbox" className="w-4 h-4 accent-[#00A9C9]" />
                </th>
                <th className="px-4 py-3 border-b">Nama Lengkap</th>
                <th className="px-4 py-3 border-b">Match Rate 🔥</th>
                <th className="px-4 py-3 border-b">Alamat Email</th>
                <th className="px-4 py-3 border-b">Nomor HP</th>
                <th className="px-4 py-3 border-b">Tahapan</th>
                <th className="px-4 py-3 border-b">Usia</th>
                <th className="px-4 py-3 border-b">Last Experience</th>
                <th className="px-4 py-3 border-b">Agama</th>
                <th className="px-4 py-3 border-b">Domisili</th>
                <th className="px-4 py-3 border-b">Jenis Kelamin</th>
                <th className="px-4 py-3 border-b">Salary</th>
              </tr>
            </thead>
            <tbody>
              {sortedCandidates.map((c, i) => (
                <tr
                  key={i}
                  className="hover:bg-gray-50 transition border-b last:border-none"
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-[#00A9C9]"
                    />
                  </td>
                  <td className="px-4 py-3 text-gray-700">{c.name}</td>
                  <td className="px-4 py-3 text-gray-700 font-medium">
                    🔥 {c.match}%
                  </td>
                  <td className="px-4 py-3 text-gray-700">{c.email}</td>
                  <td className="px-4 py-3 text-gray-700">{c.phone}</td>
                  <td className="px-4 py-3">
                    <span className="px-3 py-[2px] rounded-full bg-[#E6F7FA] text-[#00A9C9] text-[12px] font-medium">
                      {c.stage}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-700">{c.age}</td>
                  <td className="px-4 py-3 text-gray-700 truncate max-w-[180px]">
                    {c.experience}
                  </td>
                  <td className="px-4 py-3 text-gray-700">{c.religion}</td>
                  <td className="px-4 py-3 text-gray-700">{c.domicile}</td>
                  <td className="px-4 py-3 text-gray-700">{c.gender}</td>
                  <td className="px-4 py-3 text-gray-700">Rp {c.salary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ===== Avatar User ===== */}
      <div className="absolute top-8 right-8">
        <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
          <Image
            src="https://www.svgrepo.com/show/452030/avatar-default.svg"
            alt="Avatar"
            width={32}
            height={32}
          />
        </div>
      </div>
    </div>
  );
}
