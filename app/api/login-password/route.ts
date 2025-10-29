export async function POST(req) {
  const { email, password } = await req.json();

  if (email === "admin@example.com" && password === "12345678") {
    return Response.json({ success: true, message: "Login berhasil" });
  }
  return Response.json({ error: "Email atau kata sandi salah" }, { status: 401 });
}
