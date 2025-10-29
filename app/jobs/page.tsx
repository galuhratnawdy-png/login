"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salaryMin: string;
  salaryMax: string;
  description: string[];
}

const jobsData: Job[] = [
  {
    id: 1,
    title: "UX Designer",
    company: "Rakamin",
    location: "Jakarta Selatan",
    type: "Full-Time",
    salaryMin: "Rp7.000.000",
    salaryMax: "Rp15.000.000",
    logo: "/images/logo.png",
    description: [
      "Develop, test, and maintain responsive, high-performance web applications using modern front-end technologies.",
      "Collaborate with UI/UX designers to translate wireframes and prototypes into functional code.",
      "Integrate front-end components with APIs and backend services.",
      "Ensure cross-browser compatibility and optimize applications for maximum speed and scalability.",
      "Write clean, reusable, and maintainable code following best practices and coding standards.",
      "Participate in code reviews, contributing to continuous improvement and knowledge sharing.",
      "Troubleshoot and debug issues to improve usability and overall application quality.",
      "Stay updated with emerging front-end technologies and propose innovative solutions.",
      "Collaborate in Agile/Scrum ceremonies, contributing to sprint planning, estimation, and retrospectives.",
    ],
  },
  
];

export default function JobListPage() {
  const router = useRouter();
  const [selectedJob, setSelectedJob] = useState<Job>(jobsData[0]);

  const handleApply = () => {
    router.push(`/jobs/${selectedJob.id}/apply`);
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] font-sans p-8 flex gap-6 relative">
      {}
      <div className="w-[320px] flex flex-col gap-4">
        {jobsData.map((job) => (
          <div
            key={job.id}
            onClick={() => setSelectedJob(job)}
            className={`cursor-pointer border ${
              selectedJob.id === job.id
                ? "border-[#00A9C9] bg-[#f8ffff]"
                : "border-gray-200 bg-white"
            } rounded-lg p-4 hover:border-[#00A9C9] transition`}
          >
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 bg-[#E6F7FA] flex items-center justify-center rounded-md">
                <Image
                  src="/image/logo.png" 
                  alt="Logo"
                  width={20}
                  height={20}
                />
              </div>
              <div>
                <h3 className="text-[14px] font-semibold text-gray-800">
                  {job.title}
                </h3>
                <p className="text-[12px] text-gray-500">{job.company}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[12px] text-gray-500 mt-1">
               {job.location}
            </div>
            <div className="flex items-center gap-1 text-[12px] text-gray-500 mt-1">
               {job.salaryMin} - {job.salaryMax}
            </div>
          </div>
        ))}
      </div>

      {/* === RIGHT CONTENT === */}
      <div className="flex-1 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        {/* === HEADER JOB DETAIL === */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#E6F7FA] flex items-center justify-center rounded-lg">
              <Image
                src="/image/logo.png"
                alt="Company Logo"
                width={28}
                height={28}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-[#E6F7FA] text-[#00A9C9] text-[11px] px-2 py-[2px] rounded-md font-medium">
                  {selectedJob.type}
                </span>
              </div>
              <h2 className="text-[16px] font-semibold text-gray-800 mt-1">
                {selectedJob.title}
              </h2>
              <p className="text-[13px] text-gray-500">{selectedJob.company}</p>
            </div>
          </div>

          <button
            onClick={handleApply}
            className="bg-[#FFB800] hover:bg-[#e3a600] text-white text-[13px] font-medium px-6 py-[6px] rounded-md transition"
          >
            Apply
          </button>
        </div>

        <hr className="border-gray-200 mb-4" />

        {/* === JOB DESCRIPTION === */}
        <ul className="list-disc pl-6 text-[13px] text-gray-700 space-y-2">
          {selectedJob.description.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      </div>

      {/* === TOP RIGHT AVATAR === */}
      <div className="absolute top-6 right-8">
        <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
          <Image
            src="https://www.svgrepo.com/show/452030/avatar-default.svg"
            alt="Avatar"
            width={32}
            height={32}
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
