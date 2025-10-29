import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    // ✅ Validasi email di backend juga
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Alamat email tidak valid" },
        { status: 400 }
      );
    }

    console.log(`📧 Mengirim email ke: ${email}`);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Rakamin Academy" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: "Masuk ke Rakamin",
      html: `
        <div style="font-family:Arial,sans-serif;text-align:center;padding:20px;">
          <h2>Masuk ke Rakamin</h2>
          <p>Berikut adalah link masuk yang kamu request.</p>
          <a href="https://www.rakamin.com" 
             style="background-color:#00A76F;color:white;padding:10px 20px;
                    border-radius:6px;text-decoration:none;">Masuk ke Rakamin</a>
          <p style="font-size:12px;color:#888;margin-top:16px;">
            Link ini hanya berlaku 30 menit. Jika kamu tidak meminta login, abaikan email ini.
          </p>
        </div>
      `,
    });

    return NextResponse.json({ message: "Email berhasil dikirim!" });
  } catch (error) {
    console.error("❌ Gagal kirim email:", error);
    return NextResponse.json(
      { error: "Gagal mengirim email" },
      { status: 500 }
    );
  }
}
