"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function SuccessPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center bg-[#f9fafb] px-4">
      <div className="mb-6">
        <Image
          src="/image/success.png"
          alt="Success"
          width={300}
          height={300}
          className="mx-auto"
        />
      </div>

      <h1 className="text-lg font-semibold text-gray-800 mb-2">
        🎉 Your application was sent!
      </h1>

      <p className="text-sm text-gray-600 max-w-md leading-relaxed">
        Congratulations! You’ve taken the first step towards a rewarding career at Rakamin.
        We look forward to learning more about you during the application process.
      </p>

      <button
        onClick={() => router.push("/jobs")}
        className="mt-8 bg-[#00A9C9] hover:bg-[#0090B0] text-white font-medium text-sm px-6 py-3 rounded-md shadow-sm"
      >
        Back to Jobs
      </button>
    </div>
  );
}
