const express = require("express");
const nodemailer = require("nodemailer");
const app = express();
app.use(express.json());

// ---- ПРОПИШИТЕ САМИ ----
const PORT = 3000;
const TO_EMAIL = "lashkevich.andrea@gmail.com";
const MAIL_USER = "ваш@gmail.com";
const MAIL_PASS = "ваш-app-password";
// ------------------------

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: MAIL_USER, pass: MAIL_PASS }
});

app.post("/send", async (req, res) => {
  const { name, score, total, pct } = req.body;
  if (!name || score == null || total == null) {
    return res.status(400).json({ error: "bad data" });
  }
  try {
    await transporter.sendMail({
      from: MAIL_USER,
      to: TO_EMAIL,
      subject: "Результат теста: " + name + " — " + score + "/" + total,
      text: "Участник: " + name + "\nБалл: " + score + " из " + total + " (" + pct + "%)"
    });
    res.json({ ok: true });
  } catch (err) {
    console.error("MAIL ERROR:", err.message);
    res.status(500).json({ error: "mail failed", detail: err.message });
  }
});

app.get("/health", (req, res) => res.json({ ok: true }));

app.listen(PORT, () => console.log("Сервер запущен на порту " + PORT));
