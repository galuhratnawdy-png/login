"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function CheckEmailPage() {
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const email = localStorage.getItem("userEmail");
    setUserEmail(email);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fafafa] font-sans">
      <div className="bg-white rounded-xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] p-10 w-full max-w-md text-center">
        <h1 className="text-[22px] font-semibold text-gray-800 mb-3">
          Periksa Email Anda
        </h1>
        <p className="text-[14px] text-gray-600 mb-8 leading-relaxed">
          Kami sudah mengirimkan link login ke{" "}
          <span className="font-semibold text-gray-800">
            {userEmail ?? "alamat email kamu"}
          </span>{" "}
          yang berlaku selama <span className="font-semibold">30 menit</span>.
        </p>

        <div className="flex justify-center mb-4">
          <Image
            src="/mail.png"
            alt="Ilustrasi Email"
            width={220}
            height={180}
            priority
          />
        </div>

        <p className="text-[13px] text-gray-500">
          Belum menerima email?{" "}
          <a
            href="/login"
            className="text-[#00A9C9] hover:underline font-medium"
          >
            Kirim ulang
          </a>
        </p>
      </div>
    </div>
  );
}
