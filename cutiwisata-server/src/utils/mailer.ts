import nodemailer from "nodemailer";
import { env } from "../config/env.js";

const transporter = nodemailer.createTransport({
  host: env.smtpHost,
  port: env.smtpPort,
  auth: { user: env.smtpUser, pass: env.smtpPass },
});

const buildEmailHtml = (heading: string, url: string, label: string): string => `
  <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto;">
    <h2 style="color: #0D9488;">${heading}</h2>
    <p>Klik tombol di bawah ini (berlaku <b>1 jam</b> & sekali pakai):</p>
    <p style="margin: 24px 0;">
      <a href="${url}" style="background:#0D9488;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;">${label}</a>
    </p>
    <p style="font-size: 12px; color: #64748b;">Link manual: ${url}</p>
  </div>
`;

export const sendActionEmail = async (to: string, subject: string, heading: string, actionUrl: string, buttonLabel: string): Promise<void> => {
  const html = buildEmailHtml(heading, actionUrl, buttonLabel);
  await transporter.sendMail({
    from: '"CutiWisaata" <no-reply@cutiwisata.id>',
    to,
    subject,
    html,
  });
};
