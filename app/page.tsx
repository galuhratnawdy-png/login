"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";


export default function Home() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "found" | "notfound" | "checking"
  >("idle");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);

    if (!value) {
      setStatus("idle");
      return;
    }

    setStatus("checking");

    setTimeout(() => {
      if (value.includes("test")) setStatus("found");
      else setStatus("notfound");
    }, 600);
  };

  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      alert("Masukkan alamat email terlebih dahulu.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        
        localStorage.setItem("userEmail", email);

        
        router.push("/check-email");
      } else {
        alert("Terjadi kesalahan saat mengirim email. Coba lagi nanti.");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Terjadi kesalahan saat mengirim email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fafafa] font-sans">
      <div className="w-full max-w-md flex flex-col items-start">
        {}
        <div className="mb-8 -ml-6">
          <Image
            src="/rakamin-logo.png"
            alt="Rakamin Logo"
            width={180}
            height={60}
            priority
          />
        </div>

        {}
        <div className="bg-white shadow-[0_4px_20px_rgba(0,0,0,0.05)] rounded-xl w-full p-8 border border-gray-100">
          <h1 className="text-[20px] font-semibold text-gray-800 mb-1">
            Bergabung dengan Rakamin
          </h1>
          <p className="text-[13px] text-gray-500 mb-5">
            Sudah punya akun?{" "}
            <a href="/login" className="text-[#007bff] hover:underline">
              Masuk
            </a>
          </p>

          {status === "found" && (
            <div className="text-[12px] text-[#D22C2C] bg-red-50 border border-red-200 rounded-md px-3 py-2 mb-3">
              Email ini sudah terdaftar di <b>Rakamin Academy</b>.{" "}
              <a href="/login" className="underline font-medium">
                Masuk
              </a>
            </div>
          )}

          {status === "notfound" && (
            <p className="text-[12px] text-[#16A34A] mb-3">
              ✔ Email belum terdaftar, siap digunakan
            </p>
          )}

          {/* FORM LOGIN */}
          <form onSubmit={handleSubmit}>
            <label className="text-[12px] text-gray-600 mb-1 block">
              Alamat email
            </label>
            <input
              type="email"
              value={email}
              onChange={handleChange}
              placeholder="Masukkan alamat email"
              className={`w-full text-[14px] rounded-md border px-3 py-2 outline-none transition focus:ring-2 ${
                status === "found"
                  ? "border-red-300 focus:ring-red-200"
                  : "border-gray-300 focus:ring-yellow-300"
              }`}
              required
            />

            <button
              type="submit"
              disabled={loading}
              className={`mt-4 w-full text-[14px] ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#FFB800] hover:bg-[#E6A700]"
              } text-white font-medium py-2 rounded-md transition`}
            >
              {loading ? "Mengirim..." : "Daftar dengan email"}
            </button>
          </form>

          <div className="flex items-center my-4">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="px-2 text-gray-400 text-[12px]">atau</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          <button
            type="button"
            className="w-full flex items-center justify-center border border-gray-300 rounded-md py-2 text-[14px] text-black bg-white hover:bg-gray-50 transition"
            onClick={() => alert("Login dengan Google belum diaktifkan")}
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-5 h-5 mr-2"
            />
            Daftar dengan Google
          </button>
        </div>
      </div>
    </div>
  );
}
