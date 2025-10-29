"use client";

import { useState } from "react";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";

export default function PasswordLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const validateEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validasi input kosong
    if (!email || !password) {
      setError("Isi email dan kata sandi terlebih dahulu");
      return;
    }

    // Validasi format email
    if (!validateEmail(email)) {
      setError("Alamat email tidak valid");
      return;
    }

    try {
      setLoading(true);

      
      if (email === "galuhratnawdy@gmail.com" && password === "123456") {
        // Login berhasil
        localStorage.setItem("userEmail", email);
        alert("✅ Login berhasil!");
        router.push("/dashboard"); 
      } else {
        // Login gagal
        setError("Email atau kata sandi salah");
      }
    } catch (err: any) {
      setError("Terjadi kesalahan saat login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fafafa] font-sans">
      <div className="w-full max-w-md">
        {/* LOGO */}
        <div className="mb-10">
          <Image
            src="/rakamin-logo.png"
            alt="Rakamin Logo"
            width={150}
            height={50}
            className="-ml-4"
            priority
          />
        </div>

        {/* CARD */}
        <div className="bg-white w-full border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] rounded-xl p-8">
          <h1 className="text-[20px] font-semibold text-gray-800 mb-1">
            Masuk ke Rakamin
          </h1>
          <p className="text-[13px] text-gray-500 mb-6">
            Belum punya akun?{" "}
            <a
              href="/register"
              className="text-[#007bff] hover:underline font-medium"
            >
              Daftar menggunakan email
            </a>
          </p>

          {/* FORM */}
          <form onSubmit={handleSubmit}>
            <label className="block text-[12px] text-gray-600 mb-1">
              Alamat email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value.trim())}
              placeholder="Masukkan alamat email"
              className={`w-full rounded-md border ${
                error
                  ? "border-red-400 focus:ring-red-200"
                  : "border-gray-300 focus:ring-[#FFB800]"
              } text-[14px] px-3 py-[10px] placeholder:text-gray-400 outline-none focus:ring-2 transition`}
            />

            <label className="block text-[12px] text-gray-600 mb-1 mt-4">
              Kata sandi
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className={`w-full rounded-md border ${
                  error
                    ? "border-red-400 focus:ring-red-200"
                    : "border-gray-300 focus:ring-[#FFB800]"
                } text-[14px] px-3 py-[10px] placeholder:text-gray-400 outline-none focus:ring-2 transition pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[9px] text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="text-right mt-2">
              <a
                href="/forgot-password"
                className="text-[#007bff] text-[12px] hover:underline font-medium"
              >
                Lupa kata sandi?
              </a>
            </div>

            {error && (
              <p className="text-[12px] text-red-500 mt-2 flex items-center gap-1">
                ⚠️ {error}
              </p>
            )}

            <button
              type="submit"
              disabled={!email || !password || loading}
              className={`mt-4 w-full text-[14px] font-semibold py-[10px] rounded-md transition ${
                !email || !password || loading
                  ? "bg-gray-300 text-white cursor-not-allowed"
                  : "bg-[#FFB800] hover:bg-[#E6A700] text-white"
              }`}
            >
              {loading ? "Memproses..." : "Masuk"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-5">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="px-2 text-gray-400 text-[12px]">atau</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Tombol Magic Link */}
          <button
            onClick={() => router.push("/login")}
            className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded-md py-[9px] text-[14px] text-black hover:bg-gray-50 transition mb-3 font-medium"
          >
            ✉️ Kirim link login melalui email
          </button>

          {/* Tombol Google */}
          <button
            type="button"
            onClick={() => alert("Login dengan Google belum diaktifkan")}
            className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded-md bg-white text-[14px] text-gray-800 font-medium py-[9px] shadow-sm hover:shadow-md transition"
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
