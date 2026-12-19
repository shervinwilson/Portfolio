"use client";

import { useState } from "react";
import { site } from "@/data/site";

function createMailto({ name, email, message }) {
  const subject = `Portfolio contact from ${name}`;
  const body = `From: ${name} <${email}>\n\n${message}`;
  const params = new URLSearchParams({ subject, body });

  return `mailto:${site.email}?${params.toString()}`;
}

export default function ContactForm() {
  const [status, setStatus] = useState({ state: "idle", message: "" });

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus({ state: "sending", message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        const error = new Error(
          json.error || "Something went wrong. Please try again."
        );
        error.status = res.status;
        throw error;
      }

      form.reset();
      setStatus({
        state: "success",
        message: "Message sent. I'll reply by email soon.",
      });
    } catch (error) {
      setStatus({
        state: "error",
        message: error.message,
        fallbackHref:
          !error.status || error.status >= 500 ? createMailto(data) : "",
      });
    }
  }

  const sending = status.state === "sending";

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" autoComplete="name" required />
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={6} required />
      </div>

      {/* Honeypot field: hidden from people, tempting to bots. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button type="submit" className="btn btn--solid" disabled={sending}>
        {sending ? "Sending…" : "Send message"}
      </button>

      <p
        className={`form__status form__status--${status.state}`}
        role="status"
        aria-live="polite"
      >
        {status.message}
        {status.fallbackHref && (
          <>
            {" "}
            <a href={status.fallbackHref}>Open your email app to send it</a>.
          </>
        )}
      </p>
    </form>
  );
}
