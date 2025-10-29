"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { KeyRound } from "lucide-react";
import { Hands } from "@mediapipe/hands";
import { Camera } from "@mediapipe/camera_utils";

export default function MagicLinkPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const validateEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return setError("Masukkan alamat email terlebih dahulu");
    if (!validateEmail(email)) return setError("Alamat email tidak valid");

    try {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 1000)); // simulasi loading
      router.push("/login/check-email");
    } catch {
      setError("Gagal mengirim email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fafafa] font-sans">
      <div className="w-full max-w-md flex flex-col items-start">
        {/* Logo */}
        <div className="mb-8 -ml-6">
          <Image
            src="/rakamin-logo.png"
            alt="Rakamin Logo"
            width={150}
            height={50}
            priority
          />
        </div>

        {/* Card */}
        <div className="bg-white border border-gray-100 rounded-xl w-full p-8 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
          <h1 className="text-[20px] font-semibold text-gray-800 mb-1">
            Masuk ke Rakamin
          </h1>
          <p className="text-[13px] text-gray-500 mb-6">
            Belum punya akun?{" "}
            <a
              href="/register"
              className="text-[#00A9C9] hover:underline font-medium"
            >
              Daftar menggunakan email
            </a>
          </p>

          <form onSubmit={handleSubmit}>
            <label className="block text-[12px] text-gray-600 mb-1">
              Alamat email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder="Masukkan alamat email"
              className={`w-full text-[14px] text-gray-800 placeholder:text-gray-400 bg-white rounded-md border px-3 py-[10px] outline-none transition focus:ring-2 ${
                error
                  ? "border-red-400 focus:ring-red-200"
                  : "border-[#00A9C9] focus:ring-[#00A9C9]/30"
              }`}
            />
            {error && (
              <p className="text-[12px] text-red-500 mt-2 flex items-center gap-1">
                ⚠️ {error}
              </p>
            )}

            <button
              type="submit"
              disabled={!email || !!error || loading}
              className={`mt-4 w-full text-[14px] font-semibold py-[10px] rounded-md transition ${
                !email || !!error || loading
                  ? "bg-gray-300 text-white cursor-not-allowed"
                  : "bg-[#FFB800] hover:bg-[#E6A700] text-white"
              }`}
            >
              {loading ? "Mengirim..." : "Kirim link"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-5">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="px-2 text-gray-400 text-[12px]">or</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Tombol kata sandi */}
          <button
            onClick={() => router.push("/login/password")}
            className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded-md py-[9px] text-[14px] text-black hover:bg-gray-50 transition mb-3 font-medium"
          >
            <KeyRound size={16} />
            Masuk dengan kata sandi
          </button>

          {/* Tombol Google */}
          <button
            type="button"
            onClick={() => alert("Login dengan Google belum diaktifkan")}
            className="w-full flex items-center justify-center gap-2 border border-gray-300 bg-white text-[14px] text-gray-800 font-medium py-[9px] rounded-md shadow-sm hover:shadow-md transition"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-5 h-5"
            />
            Masuk dengan Google
          </button>
        </div>
      </div>
    </div>
  );
}
