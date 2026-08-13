import { NextResponse } from "next/server";
import { Resend } from "resend";

// Enquiry notification email for the lead-capture form (see
// components/LeadModal.js). Sends a table of the submitted fields to the
// admin inbox via Resend. ADMIN_EMAIL is the test inbox for now — swap it
// to the real recipient in .env.local once ready, no code change needed.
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
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set — skipping enquiry email");
    return NextResponse.json({ error: "Email not configured" }, { status: 503 });
  }

  const lead = await request.json();
  const to = (process.env.ADMIN_EMAIL || "akshay.shadow@gmail.com")
    .split(",")
    .map((email) => email.trim())
    .filter(Boolean);
  const from = process.env.RESEND_FROM || "Chidakashi Leads <onboarding@resend.dev>";

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: lead.email || undefined,
      subject: "New enquiry — " + (lead.company || lead.name || "Website lead"),
      html: buildTable(lead),
      text: buildText(lead),
    });
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Resend send failed:", err && err.name, err && err.message, err);
    return NextResponse.json({ error: "Send failed" }, { status: 502 });
  }
}
