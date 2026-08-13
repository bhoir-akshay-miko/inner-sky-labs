"use client";

import { useEffect } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

// Ported verbatim from the original static site's #leadModal markup and its
// <script type="module"> submit handler (byte-identical across all three
// original pages). Kept as an imperative DOM-driven effect rather than
// rewritten into React state/controlled inputs, matching the same
// low-risk-porting approach used for SiteInteractions.js - the modal's
// open/close/focus-trap mechanics (bound to #leadModal, #leadForm,
// [data-open-modal="leadModal"], [data-modal-close]) live in that shared
// script; this component only owns the submit → Firestore → mailto-fallback
// flow, mirroring the original's own split between the two scripts.
export default function LeadModal() {
  useEffect(() => {
    const form = document.getElementById("leadForm");
    if (!form) return;
    const modal = document.getElementById("leadModal");
    const mailFallback = document.getElementById("leadMailFallback");
    const submitBtn = form.querySelector(".lf__submit");
    const formView = document.getElementById("leadFormView");
    const thanksView = document.getElementById("leadThanksView");

    // best-effort IP → country lookup; never blocks submission for more than
    // 4s and falls back to 'Unknown' on any error, timeout, or ad-blocker
    function lookupCountry() {
      const geo = fetch("https://ipwho.is/", { cache: "no-store" })
        .then((r) => r.json())
        .then((j) => (j && j.success !== false && j.country ? j.country : "Unknown"))
        .catch(() => "Unknown");
      const timeout = new Promise((resolve) => setTimeout(() => resolve("Unknown"), 4000));
      return Promise.race([geo, timeout]);
    }

    function onSubmit(e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      const d = {};
      new FormData(form).forEach((v, k) => {
        d[k] = String(v).trim();
      });

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending…";
      }

      function closeModal() {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send";
        }
        if (modal) {
          modal.classList.remove("on");
          modal.setAttribute("aria-hidden", "true");
          document.documentElement.classList.remove("no-scroll");
        }
        form.reset();
        if (formView) formView.hidden = false;
        if (thanksView) thanksView.hidden = true;
      }

      function showThankYou() {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send";
        }
        form.reset();
        if (formView) formView.hidden = true;
        if (thanksView) thanksView.hidden = false;
        setTimeout(closeModal, 2500);
      }

      lookupCountry()
        .then((country) => {
          const lead = {
            name: d.name,
            email: d.email,
            mobile: d.mobile,
            company: d.company,
            website: d.website || "",
            requirement: d.requirement,
            page: location.pathname,
            country,
            submittedAt: new Date().toISOString(),
          };

          // best-effort admin notification email; never blocks or fails the
          // submission if it errors out (Resend down, key missing, etc.)
          fetch("/api/send-lead-email", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(lead),
          }).catch(() => {});

          return addDoc(collection(db, "leads"), { ...lead, createdAt: serverTimestamp() });
        })
        .then(showThankYou)
        .catch((err) => {
          console.error("Firestore write failed — check firebaseConfig and the Firestore rules", err);
          // mailto only as a fallback when the write itself failed, so a lead
          // isn't silently lost - a successful submission no longer opens a mail client
          const subject = "New inquiry — " + (d.company || d.name);
          const body =
            "Name: " + d.name + "\n" +
            "Email: " + d.email + "\n" +
            "Mobile: " + d.mobile + "\n" +
            "Company: " + d.company + "\n" +
            "Website: " + (d.website || "—") + "\n\n" +
            "Requirement:\n" + d.requirement;
          if (mailFallback) {
            mailFallback.setAttribute(
              "href",
              "mailto:ceo@miko.ai?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body)
            );
            mailFallback.click();
          }
          closeModal();
        });
    }

    form.addEventListener("submit", onSubmit);
    return () => form.removeEventListener("submit", onSubmit);
  }, []);

  return (
    <div className="modal" id="leadModal" aria-hidden="true">
      <div className="modal__ov" data-modal-close></div>
      <div className="modal__box" role="dialog" aria-modal="true" aria-labelledby="leadModalT">
        <button className="modal__x" type="button" data-modal-close aria-label="Close">
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
        <div id="leadFormView">
          <p className="kicker">
            <b>Get in touch</b>
          </p>
          <h3 id="leadModalT" className="h3" style={{ marginTop: "10px" }}>
            Talk to the Chidakashi team
          </h3>
          <form className="lf" id="leadForm" noValidate>
            <div className="lf__row">
              <label className="lf__f">
                <span>Name</span>
                <input type="text" name="name" required autoComplete="name" />
              </label>
              <label className="lf__f">
                <span>Email</span>
                <input type="email" name="email" required autoComplete="email" />
              </label>
            </div>
            <div className="lf__row">
              <label className="lf__f">
                <span>Mobile number</span>
                <input type="tel" name="mobile" required autoComplete="tel" />
              </label>
              <label className="lf__f">
                <span>Company name</span>
                <input type="text" name="company" required autoComplete="organization" />
              </label>
            </div>
            <label className="lf__f">
              <span>Company website</span>
              <input type="url" name="website" placeholder="https://" autoComplete="url" />
            </label>
            <label className="lf__f">
              <span>Requirement</span>
              <textarea name="requirement" required placeholder="What are you looking to build or solve?"></textarea>
            </label>
            <button className="btn btn--p lf__submit" type="submit">
              Send
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            {/* <p className="lf__note">Opens your email client with these details filled in, addressed to sneh@miko.ai.</p> */}
          </form>
        </div>
        <div id="leadThanksView" className="lf__thanks" hidden>
          <span className="lf__thanks-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <p className="kicker">
            <b>Thank you</b>
          </p>
          <h3 className="h3" style={{ marginTop: "10px" }}>
            We&apos;ve got your details
          </h3>
          <p>Thanks for reaching out — our team will get back to you shortly.</p>
          <button className="btn btn--p" type="button" data-modal-close>
            Close
          </button>
        </div>
        <a href="mailto:ceo@miko.ai" id="leadMailFallback" hidden aria-hidden="true" tabIndex={-1}>
          ceo@miko.ai
        </a>
      </div>
    </div>
  );
}
