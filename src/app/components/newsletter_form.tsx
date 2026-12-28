"use client";

import { useId, useState } from "react";
import Turnstile from "./turnstile";

type Status = "idle" | "loading" | "success" | "error";

export default function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const id = useId();

  const heading = dark ? "text-white" : "text-ink";
  const body = dark ? "text-white/70" : "text-granite";
  const label = dark ? "text-white/80" : "text-ink";
  const field = dark
    ? "border-white/55 bg-white/5 text-white focus:border-white"
    : "border-granite bg-white text-ink focus:border-ink";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    if (!token) {
      setStatus("error");
      setMessage("The security check is still loading. Wait a moment, then subscribe again.");
      return;
    }

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ first_name: name, email, token }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "We couldn't add you just now. Try again in a minute.");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("We couldn't reach the server. Check your connection and try again.");
    } finally {
      // Turnstile tokens are single-use.
      setResetKey((k) => k + 1);
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="w-full max-w-md">
        <h2 className={`text-lg font-bold ${heading}`}>You&apos;re subscribed</h2>
        <p className={`mt-2 ${body}`}>
          We&apos;ll email you as the event takes shape.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <h2 className={`text-lg font-bold ${heading}`}>Get event updates</h2>
      <p className={`mt-2 text-sm leading-relaxed ${body}`}>
        Course news, volunteer calls and race dates, a few times a year.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
        <div>
          <label htmlFor={`${id}-name`} className={`mb-1 block text-sm font-medium ${label}`}>
            First name <span className={`font-normal ${body}`}>(optional)</span>
          </label>
          <input
            id={`${id}-name`}
            type="text"
            autoComplete="given-name"
            maxLength={60}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`w-full rounded-lg border px-4 py-3 outline-none transition-colors ${field}`}
          />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={`mb-1 block text-sm font-medium ${label}`}>
            Email
          </label>
          <input
            id={`${id}-email`}
            type="email"
            autoComplete="email"
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            aria-invalid={status === "error" || undefined}
            aria-describedby={status === "error" ? `${id}-error` : undefined}
            className={`w-full rounded-lg border px-4 py-3 outline-none transition-colors ${field}`}
          />
        </div>
        <Turnstile onToken={setToken} theme={dark ? "dark" : "light"} resetKey={resetKey} />
        <button
          type="submit"
          disabled={status === "loading"}
          className="mt-1 rounded-full bg-race px-6 py-3 font-bold text-white transition-colors hover:bg-race-dark disabled:opacity-60"
        >
          {status === "loading" ? "Subscribing…" : "Subscribe"}
        </button>

        {status === "error" && message && (
          <p id={`${id}-error`} role="alert" className={`text-sm ${dark ? "text-red-300" : "text-race"}`}>
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
