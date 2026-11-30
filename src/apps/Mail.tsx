"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { profile } from "@/content/content";
import {
  EMAIL_MAX,
  HONEYPOT_FIELD,
  MESSAGE_MAX,
  validateContact,
  type ContactResponse,
} from "@/lib/contact";
import styles from "./Mail.module.css";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; replyTo: string }
  | { kind: "error"; message: string };

const NETWORK_ERROR = `Couldn't reach the server. Check your connection and try again, or email ${profile.email}.`;

/** Contact form. Sends through /api/contact (Resend); only shows "sent" when the server confirms. */
export function Mail() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const honeypotRef = useRef<HTMLInputElement>(null);
  const sending = status.kind === "sending";

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const invalid = validateContact({ email, message });
    if (invalid) {
      setStatus({ kind: "error", message: invalid });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          message,
          [HONEYPOT_FIELD]: honeypotRef.current?.value ?? "",
        }),
      });
      const data = (await res.json().catch(() => null)) as ContactResponse | null;
      if (res.ok && data?.ok) {
        setStatus({ kind: "sent", replyTo: email.trim() });
        setMessage("");
      } else {
        setStatus({
          kind: "error",
          message: data && !data.ok ? data.error : `Sorry, your message couldn't be sent. Please email ${profile.email} directly.`,
        });
      }
    } catch {
      setStatus({ kind: "error", message: NETWORK_ERROR });
    }
  };

  if (status.kind === "sent") {
    return (
      <div className={styles.pad}>
        <div className={styles.sent} role="status">
          <p className={styles.sentTitle}>Message sent.</p>
          <p>
            Thanks! I&apos;ll reply to <b>{status.replyTo}</b>.
          </p>
        </div>
        <div className={styles.row}>
          <button type="button" className="bevel-raised btn" onClick={() => setStatus({ kind: "idle" })}>
            Write another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className={styles.pad} onSubmit={onSubmit} noValidate aria-busy={sending}>
      <div className={`bevel-sunken ${styles.to}`}>To: {profile.email}</div>

      <label className={styles.label} htmlFor={`${id}-email`}>
        Your email
      </label>
      <input
        id={`${id}-email`}
        className={`bevel-sunken ${styles.field}`}
        type="email"
        autoComplete="email"
        required
        maxLength={EMAIL_MAX}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={sending}
      />

      <label className={styles.label} htmlFor={`${id}-message`}>
        Message
      </label>
      <textarea
        id={`${id}-message`}
        className={`bevel-sunken ${styles.field} ${styles.message}`}
        required
        maxLength={MESSAGE_MAX}
        placeholder="Tell me about your project…"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        disabled={sending}
      />

      {/* Honeypot: hidden from people and screen readers; bots that fill every field get refused. */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor={`${id}-${HONEYPOT_FIELD}`}>Leave this empty</label>
        <input
          ref={honeypotRef}
          id={`${id}-${HONEYPOT_FIELD}`}
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className={styles.row}>
        <button type="submit" className="bevel-raised btn is-primary" disabled={sending}>
          {sending ? "Sending…" : "Send"}
        </button>
      </div>

      <div aria-live="polite">
        {sending && <p className={styles.note}>Sending your message…</p>}
        {status.kind === "error" && (
          <p className={styles.error} role="alert">
            {status.message}
          </p>
        )}
      </div>
    </form>
  );
}
