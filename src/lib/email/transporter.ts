import nodemailer from "nodemailer";

export function isEmailConfigured(): boolean {
  return Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
}

export function getTransporter() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
}

export function notifyToAddress(): string | undefined {
  return process.env.LEAD_NOTIFY_EMAIL || process.env.GMAIL_USER;
}
