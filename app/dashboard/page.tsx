"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Job {
  id: number;
  title: string;
  type: string;
  salaryMin: string;
  salaryMax: string;
  description: string;
  candidates: string;
  date: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [form, setForm] = useState({
    title: "",
    type: "",
    description: "",
    candidates: "",
    salaryMin: "",
    salaryMax: "",
  });

  const [profileSettings, setProfileSettings] = useState(
    Array(8).fill("Mandatory")
  );

  const profileFields = [
    "Full name",
    "Photo Profile",
    "Gender",
    "Domicile",
    "Email",
    "Phone number",
    "LinkedIn link",
    "Date of birth",
  ];

  useEffect(() => {
    const user = localStorage.getItem("userEmail");
    if (!user) router.push("/login/password");
  }, [router]);

  // Handle publish job
  const handlePublish = () => {
    if (
      !form.title ||
      !form.type ||
      !form.description ||
      !form.candidates ||
      !form.salaryMin ||
      !form.salaryMax
    ) {
      alert("Harap isi semua data terlebih dahulu!");
      return;
    }

    const newJob: Job = {
      id: Date.now(),
      title: form.title,
      type: form.type,
      salaryMin: form.salaryMin,
      salaryMax: form.salaryMax,
      description: form.description,
      candidates: form.candidates,
      date: new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };

    setJobs([newJob, ...jobs]);
    setForm({
      title: "",
      type: "",
      description: "",
      candidates: "",
      salaryMin: "",
      salaryMax: "",
    });
    setShowModal(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  const handleProfileToggle = (index: number, option: string) => {
    const updated = [...profileSettings];
    updated[index] = option;
    setProfileSettings(updated);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] font-sans p-6 relative">
      {/* HEADER */}
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-[18px] font-semibold text-gray-800 mt-2">Job List</h1>
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
            <Image
              src="https://www.svgrepo.com/show/452030/avatar-default.svg"
              alt="User Avatar"
              width={32}
              height={32}
            />
          </div>
        </div>
      </header>

      {/* SEARCH + SIDE CARD */}
      <div className="flex items-start justify-between mb-10">
        <div className="relative flex-1 mr-6">
          <input
            type="text"
            placeholder="Search by job details"
            className="w-full bg-white border border-gray-200 rounded-md px-4 py-2 text-[14px] placeholder:text-gray-400 focus:ring-2 focus:ring-[#00A9C9]/30 outline-none shadow-sm"
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            className="w-5 h-5 text-gray-400 absolute right-3 top-2.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16z"
            />
          </svg>
        </div>

        {/* CARD RECRUIT */}
        <div className="w-[260px] bg-[#111827] text-white rounded-xl overflow-hidden shadow-md">
          <div className="bg-[url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=60')] bg-cover bg-center p-4">
            <h3 className="text-[13px] font-semibold mb-1">
              Recruit the best candidates
            </h3>
            <p className="text-[12px] text-gray-200 mb-3 leading-snug">
              Create jobs, invite, and hire with ease
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="bg-[#00A9C9] hover:bg-[#0090B0] text-white text-[13px] font-medium py-[6px] px-3 rounded-md transition w-full"
            >
              Create a new job
            </button>
          </div>
        </div>
      </div>

      {/* JOB LIST */}
      {jobs.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-12">
          <Image
            src="/no-job.png"
            alt="No Job"
            width={360}
            height={300}
            className="mb-8"
          />
          <h2 className="text-[16px] font-medium text-gray-800 mb-1">
            No job openings available
          </h2>
          <p className="text-[13px] text-gray-500 mb-6">
            Create a job opening now and start the candidate process.
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="bg-[#00A9C9] hover:bg-[#0090B0] text-white font-semibold text-[14px] px-6 py-[10px] rounded-md transition"
          >
            Create a new job
          </button>
        </div>
      ) : (
        <div className="space-y-4 animate-fade-in">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white border border-gray-100 rounded-xl shadow-sm px-5 py-4 flex justify-between items-center"
            >
              <div>
                <p className="text-[12px] text-gray-500 mb-1">
                  started on {job.date}
                </p>
                <h3 className="text-[15px] font-semibold text-gray-800">
                  {job.title}
                </h3>
                <p className="text-[13px] text-gray-600">
                  {job.salaryMin} - {job.salaryMax}
                </p>
              </div>
              <button 
              onClick={() => router.push("/dashboard/manage-candidate")}
              className="bg-[#00A9C9] hover:bg-[#0090B0] text-white text-[13px] font-medium px-5 py-[6px] rounded-md transition">
                Manage Job
              </button>
            </div>
          ))}
        </div>
      )}

      {/* MODAL CREATE JOB */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#00000080] backdrop-blur-[1px] z-[100]">
          <div className="bg-white rounded-2xl shadow-2xl w-[820px] max-h-[90vh] flex flex-col overflow-hidden">
            {/* HEADER */}
            <div className="flex justify-between items-center border-b border-gray-200 px-6 py-4 bg-gray-50">
              <h2 className="text-[17px] font-semibold text-gray-800">
                Job Opening
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700 text-[22px] leading-none"
              >
                ×
              </button>
            </div>

            {/* BODY */}
            <div className="p-6 overflow-y-auto space-y-4">
              {/* Job Name */}
              <div>
                <label className="text-[13px] font-medium text-gray-700">
                  Job Name<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Ex. Front End Engineer"
                  className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-[14px] outline-none focus:ring-2 focus:ring-[#00A9C9]/30"
                />
              </div>

              {/* Job Type */}
              <div>
                <label className="text-[13px] font-medium text-gray-700">
                  Job Type<span className="text-red-500">*</span>
                </label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-[14px] outline-none focus:ring-2 focus:ring-[#00A9C9]/30"
                >
                  <option value="">Select job type</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Internship">Internship</option>
                  <option value="Freelance">Freelance</option>
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="text-[13px] font-medium text-gray-700">
                  Job Description<span className="text-red-500">*</span>
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Ex."
                  className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-[14px] h-[80px] outline-none focus:ring-2 focus:ring-[#00A9C9]/30"
                />
              </div>

              {/* Candidate */}
              <div>
                <label className="text-[13px] font-medium text-gray-700">
                  Number of Candidate Needed<span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={form.candidates}
                  onChange={(e) =>
                    setForm({ ...form, candidates: e.target.value })
                  }
                  placeholder="Ex. 2"
                  className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-[14px] outline-none focus:ring-2 focus:ring-[#00A9C9]/30"
                />
              </div>

              {/* Salary */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] text-gray-600 mb-1">
                    Minimum Estimated Salary
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 text-[14px]">
                    <span className="text-gray-500 mr-2">Rp</span>
                    <input
                      type="text"
                      value={form.salaryMin}
                      onChange={(e) =>
                        setForm({ ...form, salaryMin: e.target.value })
                      }
                      placeholder="7.000.000"
                      className="w-full outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[12px] text-gray-600 mb-1">
                    Maximum Estimated Salary
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 text-[14px]">
                    <span className="text-gray-500 mr-2">Rp</span>
                    <input
                      type="text"
                      value={form.salaryMax}
                      onChange={(e) =>
                        setForm({ ...form, salaryMax: e.target.value })
                      }
                      placeholder="8.000.000"
                      className="w-full outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Minimum Profile Information */}
              <div className="mt-6">
                <h3 className="text-[13px] font-semibold text-gray-800 mb-3">
                  Minimum Profile Information Required
                </h3>
                <div className="space-y-3">
                  {profileFields.map((field, i) => (
                    <div
                      key={field}
                      className="flex justify-between items-center border-b border-gray-100 pb-2"
                    >
                      <span className="text-[13px] text-gray-700">{field}</span>
                      <div className="flex items-center gap-2">
                        {["Mandatory", "Optional", "Off"].map((opt) => (
                          <button
                            key={opt}
                            onClick={() => handleProfileToggle(i, opt)}
                            className={`text-[12px] px-3 py-[4px] rounded-full border transition ${
                              profileSettings[i] === opt
                                ? "bg-[#00A9C9] text-white border-[#00A9C9]"
                                : "border-gray-200 text-gray-500 hover:bg-gray-100"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* FOOTER */}
            <div className="flex justify-end border-t border-gray-200 px-6 py-4 bg-gray-50">
              <button
                onClick={handlePublish}
                className="bg-[#00A9C9] hover:bg-[#0090B0] text-white text-[13px] font-medium px-5 py-2 rounded-md shadow-sm transition"
              >
                Publish Job
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      {showToast && (
        <div className="fixed bottom-6 left-6 bg-white border border-gray-200 shadow-md rounded-md px-4 py-2 flex items-center gap-2 text-[13px] text-gray-700 animate-fade-in">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="#00A9C9"
            className="w-4 h-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"
            />
          </svg>
          <span>Job vacancy successfully created</span>
        </div>
      )}
    </div>
  );
}
