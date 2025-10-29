"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import CameraModal from "./CameraModal";
import DatePicker, { registerLocale } from "react-datepicker";
import enGB from "date-fns/locale/en-GB";
import "react-datepicker/dist/react-datepicker.css";
import "react-phone-input-2/lib/style.css";
import PhoneInput from "react-phone-input-2";

registerLocale("en-GB", enGB);

type Region = {
  province: string;
  city: string;
};

export default function ApplyPage() {
  // Form State
  const [form, setForm] = useState({
    name: "",
    dob: "",
    gender: "",
    domicile: "",
    phone: "",
    email: "",
    linkedin: "",
    photo: "",
  });

  const router = useRouter();

  // Region Data
  const [regions, setRegions] = useState<Region[]>([]);
  const [loadingRegions, setLoadingRegions] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Camera Modal
  const [openCamera, setOpenCamera] = useState(false);

  // Fetch province & city from GitHub JSON
  useEffect(() => {
    const loadRegions = async () => {
      try {
        const [provRes, regRes] = await Promise.all([
          fetch(
            "https://raw.githubusercontent.com/Caknoooo/provinces-cities-indonesia/main/json/provinces.json"
          ),
          fetch(
            "https://raw.githubusercontent.com/Caknoooo/provinces-cities-indonesia/main/json/regencies.json"
          ),
        ]);

        if (!provRes.ok || !regRes.ok)
          throw new Error("Failed to load provinces or regencies");

        const provinces = await provRes.json();
        const regencies = await regRes.json();

        const mapped = regencies.map((r: any) => {
          const province = provinces.find((p: any) => p.id === r.province_id);
          const cityName =
            r.type && r.regency
              ? `${r.type} ${r.regency}`
              : r.regency || r.name || "Unknown City";

          return {
            province: province?.name || "Unknown Province",
            city: cityName,
          };
        });

        mapped.sort((a, b) => a.province.localeCompare(b.province));
        setRegions(mapped);
      } catch (err) {
        console.error("❌ Failed to load region data:", err);
      } finally {
        setLoadingRegions(false);
      }
    };

    loadRegions();
  }, []);

  // Filter Regions by search term
  const filteredRegions = useMemo(() => {
    if (!searchTerm) return regions;
    const term = searchTerm.toLowerCase();
    return regions.filter(
      (r) =>
        r.city.toLowerCase().includes(term) ||
        r.province.toLowerCase().includes(term)
    );
  }, [regions, searchTerm]);

  // Camera handler
  const handleCapture = (dataUrl: string) => {
    setForm({ ...form, photo: dataUrl });
    setOpenCamera(false);
  };

  // Calculate age
  const calculateAge = (dob: string) => {
    if (!dob) return "";
    const birthDate = new Date(dob);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const month = today.getMonth() - birthDate.getMonth();

    return month < 0 || (month === 0 && today.getDate() < birthDate.getDate())
      ? age - 1
      : age;
  };

  // Submit Form → Redirect to Success Page
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/success");
  };

  
  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col items-center py-10 px-6">
      {/* HEADER */}
      <div className="w-full max-w-2xl flex items-center justify-between mb-4">
        <div className="flex items-center gap-3 ml-[4px]">
          <button
            onClick={() => history.back()}
            className="text-gray-600 hover:text-[#00A9C9] text-xl"
          >
            ←
          </button>
          <h1 className="text-[18px] font-semibold text-gray-800 tracking-tight">
            Apply Front End at Rakamin
          </h1>
        </div>

        <p className="text-[12px] text-gray-500 flex items-center gap-1 mr-[6px]">
          <span className="text-[#0077b6] text-[14px]">ℹ️</span>
          This field required to fill
        </p>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-200 rounded-xl shadow-sm w-full max-w-2xl p-8"
      >
        <p className="text-red-500 text-[13px] font-medium mb-4">* Required</p>

        {/* PHOTO PROFILE */}
        <div className="flex flex-col items-start mb-6">
          <p className="text-[13px] font-medium text-gray-700 mb-2">
            Photo Profile
          </p>

          <div className="w-28 h-28 rounded-full overflow-hidden bg-gray-100 border border-gray-300 mb-3">
            {form.photo ? (
              <img
                src={form.photo}
                alt="Captured"
                className="object-cover w-full h-full"
              />
            ) : (
              <Image
                src="/image/avatar.png"
                alt="Profile"
                width={112}
                height={112}
                className="object-cover"
              />
            )}
          </div>

          <button
            type="button"
            onClick={() => setOpenCamera(true)}
            className="border border-gray-300 rounded-md px-4 py-[7px] text-[13px] font-medium text-gray-700 hover:bg-gray-100 transition flex items-center gap-2"
          >
            <Image
              src="/image/camera-icon.png"
              alt="Camera"
              width={16}
              height={16}
            />
            Take a Picture
          </button>
        </div>

        {/* INPUT FIELDS */}
        <div className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-[13px] font-medium text-gray-700 mb-1">
              Full Name<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter your full name"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-[14px] outline-none focus:ring-2 focus:ring-[#00A9C9]/30"
              required
            />
          </div>

          {/* Date of Birth */}
          <div>
            <label className="block text-[13px] font-medium text-gray-700 mb-1">
              Date of Birth<span className="text-red-500">*</span>
            </label>
            <DatePicker
              selected={form.dob ? new Date(form.dob) : null}
              onChange={(date: Date | null) =>
                setForm({ ...form, dob: date ? date.toISOString() : "" })
              }
              dateFormat="dd/MM/yyyy"
              showMonthDropdown
              showYearDropdown
              scrollableYearDropdown
              dropdownMode="select"
              maxDate={new Date()}
              placeholderText="Select your date of birth"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-[14px] outline-none focus:ring-2 focus:ring-[#00A9C9]/30"
              locale="en-GB"
              required
            />
            {form.dob && (
              <p className="text-[12px] text-gray-500 mt-1">
                Age: {calculateAge(form.dob)} years
              </p>
            )}
          </div>

          {/* Gender */}
          <div>
            <label className="block text-[13px] font-medium text-gray-700 mb-1">
              Pronoun (gender)<span className="text-red-500">*</span>
            </label>
            <div className="flex gap-6 mt-1">
              {["female", "male"].map((g) => (
                <label
                  key={g}
                  className="flex items-center gap-2 text-[14px] text-gray-700 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="gender"
                    value={g}
                    checked={form.gender === g}
                    onChange={(e) =>
                      setForm({ ...form, gender: e.target.value })
                    }
                    className="accent-[#00A9C9] w-4 h-4"
                  />
                  <span>
                    {g === "female" ? "She/her (Female)" : "He/him (Male)"}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Domicile */}
          <div className="relative">
            <label className="block text-[13px] font-medium text-gray-700 mb-1">
              Domicile<span className="text-red-500">*</span>
            </label>

            {loadingRegions ? (
              <p className="text-[12px] text-gray-400 mb-1">
                Loading domicile data...
              </p>
            ) : (
              <div className="flex flex-col w-full">
                {/* Search bar */}
                <input
                  type="text"
                  placeholder="Search city or province..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border border-gray-300 border-b-0 rounded-t-md px-3 py-2 text-[13px] outline-none focus:ring-2 focus:ring-[#00A9C9]/30"
                />

                {/* Dropdown */}
                <div className="relative">
                  <select
                    value={form.domicile}
                    onChange={(e) =>
                      setForm({ ...form, domicile: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-b-md px-3 py-2 text-[14px] outline-none focus:ring-2 focus:ring-[#00A9C9]/30 appearance-none"
                    required
                  >
                    <option value="">Choose your domicile</option>
                    {Array.from(
                      new Set(filteredRegions.map((r) => r.province))
                    ).map((province, i) => (
                      <optgroup
                        key={`prov-${province}-${i}`}
                        label={`Provinsi ${province}`}
                      >
                        {filteredRegions
                          .filter((r) => r.province === province)
                          .map((city, j) => (
                            <option
                              key={`city-${province}-${city.city}-${j}`}
                              value={`${city.city}, ${province}`}
                            >
                              {city.city}
                            </option>
                          ))}
                      </optgroup>
                    ))}
                  </select>

                  {/* Dropdown Icon */}
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-500">
                    ▼
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Phone Number with Flags */}
          <div>
            <label className="block text-[13px] font-medium text-gray-700 mb-1">
              Phone Number<span className="text-red-500">*</span>
            </label>

            <PhoneInput
              country={"id"}
              value={form.phone}
              onChange={(phone) => setForm({ ...form, phone })}
              inputClass="!w-full !text-[14px] !py-[10px] !pl-[48px] !border !border-gray-300 !rounded-md !outline-none focus:!ring-2 focus:!ring-[#00A9C9]/30"
              buttonClass="!border-gray-300"
              dropdownClass="!text-[13px]"
              enableSearch
              searchPlaceholder="Search country..."
              autoFormat
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-[13px] font-medium text-gray-700 mb-1">
              Email<span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              placeholder="Enter your email address"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-[14px] outline-none focus:ring-2 focus:ring-[#00A9C9]/30"
              required
            />
          </div>

          {/* LinkedIn */}
          <div>
            <label className="block text-[13px] font-medium text-gray-700 mb-1">
              Link LinkedIn<span className="text-red-500">*</span>
            </label>
            <input
              type="url"
              value={form.linkedin}
              onChange={(e) =>
                setForm({ ...form, linkedin: e.target.value })
              }
              placeholder="https://linkedin.com/in/username"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-[14px] outline-none focus:ring-2 focus:ring-[#00A9C9]/30"
              required
            />
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          className="mt-8 w-full bg-[#00A9C9] hover:bg-[#0090B0] text-white font-medium text-[15px] py-3 rounded-md transition"
        >
          Submit
        </button>
      </form>

      {/* CAMERA MODAL */}
      {openCamera && (
        <CameraModal
          onClose={() => setOpenCamera(false)}
          onCapture={handleCapture}
        />
      )}
    </div>
  );
}
