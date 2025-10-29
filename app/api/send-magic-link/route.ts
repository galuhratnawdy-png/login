import nodemailer from "nodemailer";

export async function POST(req) {
  const { email } = await req.json();

  
  if (!email || !email.includes("@")) {
    return new Response("Email tidak valid", { status: 400 });
  }

  
  const token = Math.random().toString(36).substring(2);
  const link = `http://localhost:3000/verify?token=${token}`;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Link login kamu",
    html: `<p>Klik link di bawah untuk masuk:</p><a href="${link}">${link}</a>`,
  });

  return new Response("OK", { status: 200 });
}
