import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your App Title",
  description: "Your app description",
};

// ⚠️ Hapus `export default function RootLayout` duplikat sebelumnya!
// Hanya sisakan satu fungsi ini ↓
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* ✅ Preload Mediapipe agar kamera langsung cepat */}
        <script
          src="https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js"
          async
        />
        <script
          src="https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js"
          async
        />
        <script
          src="https://cdn.jsdelivr.net/npm/@mediapipe/drawing_utils/drawing_utils.js"
          async
        />
        <link
          rel="preload"
          href="/image/hands_solution_wasm_bin.wasm"
          as="fetch"
          type="application/wasm"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
