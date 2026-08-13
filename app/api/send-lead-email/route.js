import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Enquiry notification email for the lead-capture form (see
// components/LeadModal.js). Sends a table of the submitted fields to the
// admin inboxes in ADMIN_EMAIL via Gmail/Workspace SMTP (no domain
// verification needed, unlike Resend's sandbox sender).
const FIELDS = [
  ["Name", "name"],
  ["Email", "email"],
  ["Mobile", "mobile"],
  ["Company", "company"],
  ["Website", "website"],
  ["Requirement", "requirement"],
  ["Page", "page"],
  ["Country", "country"],
  ["Submitted at", "submittedAt"],
];

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
}

function buildTable(lead) {
  const rows = FIELDS.map(([label, key]) => {
    const value = escapeHtml(lead[key] || "—").replace(/\n/g, "<br/>");
    return (
      `<tr>` +
      `<td style="padding:8px 14px;border:1px solid #e5e5e5;font-weight:600;background:#fafafa;white-space:nowrap;vertical-align:top">${label}</td>` +
      `<td style="padding:8px 14px;border:1px solid #e5e5e5">${value}</td>` +
      `</tr>`
    );
  }).join("");
  return `<table style="border-collapse:collapse;font-family:sans-serif;font-size:14px;width:100%;max-width:640px">${rows}</table>`;
}

// Plain-text alternative alongside the HTML table — mail without one is a
// common spam-filter signal, and some clients prefer it anyway.
function buildText(lead) {
  return FIELDS.map(([label, key]) => `${label}: ${lead[key] || "—"}`).join("\n");
}

export async function POST(request) {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_APP_PASSWORD;
  if (!smtpUser || !smtpPass) {
    console.error("SMTP_USER / SMTP_APP_PASSWORD is not set — skipping enquiry email");
    return NextResponse.json({ error: "Email not configured" }, { status: 503 });
  }

  const lead = await request.json();
  const to = (process.env.ADMIN_EMAIL || smtpUser)
    .split(",")
    .map((email) => email.trim())
    .filter(Boolean);

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: smtpUser, pass: smtpPass },
    });
    await transporter.sendMail({
      from: `Chidakashi Leads <${smtpUser}>`,
      to,
      replyTo: lead.email || undefined,
      subject: "New enquiry — " + (lead.company || lead.name || "Website lead"),
      html: buildTable(lead),
      text: buildText(lead),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("SMTP send failed:", err && err.name, err && err.message, err);
    return NextResponse.json({ error: "Send failed" }, { status: 502 });
  }
}
