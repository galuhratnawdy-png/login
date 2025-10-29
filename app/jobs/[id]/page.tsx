"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import dynamic from "next/dynamic";

const CameraModal = dynamic(() => import("./CameraModal"), { ssr: false });

export default function ApplyPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    dob: "",
    gender: "",
    domicile: "",
    phone: "",
    email: "",
    linkedin: "",
  });

  const [showCamera, setShowCamera] = useState(false);
  const [avatar, setAvatar] = useState<string | null>("/images/avatar.png");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("✅ Application submitted successfully!");
    router.push("/jobs");
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] flex items-center justify-center px-4 py-10">
      <div className="bg-white w-full max-w-[900px] rounded-2xl shadow-md border border-gray-200 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={() => router.back()}
            className="text-gray-600 hover:text-[#00A9C9] text-[20px]"
          >
            ←
          </button>
          <h1 className="text-[18px] font-semibold text-gray-800">
            Apply Front End at Rakamin
          </h1>
          <p className="text-[12px] text-gray-500 flex items-center gap-1">
            <span className="text-[#0077b6] text-[14px]">ℹ️</span> This field required to fill
          </p>
        </div>

        <form onSubmit={handleSubmit} className="relative">
          <p className="text-sm text-red-500 font-medium mb-2">* Required</p>

          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6">
            {/* Left: profile picture */}
            <div className="flex flex-col items-center">
              <p className="text-[13px] font-medium text-gray-700 mb-2">Photo Profile</p>

              <div className="w-32 h-32 rounded-full bg-gray-100 border border-gray-300 flex items-center justify-center mb-3 overflow-hidden">
                {/* avatar either url or default */}
                <Image
                  src={avatar || "/images/avatar.png"}
                  alt="avatar"
                  width={128}
                  height={128}
                  className="object-cover"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowCamera(true)}
                className="border border-gray-300 rounded-md px-4 py-2 text-[13px] hover:bg-gray-100 transition flex items-center gap-2"
              >
                <Image src="/images/camera-icon.png" width={16} height={16} alt="cam" />
                <span>Take a Picture</span>
              </button>
            </div>

            {/* Right: form fields */}
            <div>
              {/* Full name */}
              <label className="block text-[13px] font-medium text-gray-700 mb-1">Full name*</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter your full name"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-[14px] mb-4 outline-none focus:ring-2 focus:ring-[#00A9C9]/30"
                required
              />

              <label className="block text-[13px] font-medium text-gray-700 mb-1">Date of birth*</label>
              <input
                type="date"
                value={form.dob}
                onChange={(e) => setForm({ ...form, dob: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-[14px] mb-4 outline-none focus:ring-2 focus:ring-[#00A9C9]/30"
                required
              />

              <label className="block text-[13px] font-medium text-gray-700 mb-1">Pronoun (gender)*</label>
              <div className="flex gap-6 mb-4">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    value="female"
                    checked={form.gender === "female"}
                    onChange={(e) => setForm({ ...form, gender: e.target.value })}
                  />
                  She/her (Female)
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    value="male"
                    checked={form.gender === "male"}
                    onChange={(e) => setForm({ ...form, gender: e.target.value })}
                  />
                  He/him (Male)
                </label>
              </div>

              <label className="block text-[13px] font-medium text-gray-700 mb-1">Domicile*</label>
              <select
                value={form.domicile}
                onChange={(e) => setForm({ ...form, domicile: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-[14px] mb-4 outline-none focus:ring-2 focus:ring-[#00A9C9]/30"
                required
              >
                <option value="">Choose your domicile</option>
                <option value="Jakarta">Jakarta</option>
                <option value="Bandung">Bandung</option>
                <option value="Surabaya">Surabaya</option>
                <option value="Yogyakarta">Yogyakarta</option>
              </select>

              <label className="block text-[13px] font-medium text-gray-700 mb-1">Phone number*</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+62 81XXXXXXXX"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-[14px] mb-4 outline-none focus:ring-2 focus:ring-[#00A9C9]/30"
                required
              />

              <label className="block text-[13px] font-medium text-gray-700 mb-1">Email*</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Enter your email address"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-[14px] mb-4 outline-none focus:ring-2 focus:ring-[#00A9C9]/30"
                required
              />

              <label className="block text-[13px] font-medium text-gray-700 mb-1">Link Linkedin</label>
              <input
                type="url"
                value={form.linkedin}
                onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                placeholder="https://linkedin.com/in/username"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-[14px] mb-4 outline-none focus:ring-2 focus:ring-[#00A9C9]/30"
              />
            </div>
          </div>

          {/* Submit bar */}
          <div className="mt-6">
            <button
              type="submit"
              className="w-full bg-[#00A9C9] hover:bg-[#0090B0] text-white font-medium text-[15px] py-3 rounded-md"
            >
              Submit
            </button>
          </div>
        </form>
      </div>

      {/* Camera modal (simulated) */}
      {showCamera && (
        <CameraModal
          onClose={() => setShowCamera(false)}
          onCapture={(dataUrl) => {
            setAvatar(dataUrl);
            setShowCamera(false);
          }}
        />
      )}
    </div>
  );
}
