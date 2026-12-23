"use client";

import { useId, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const id = useId();

  const heading = dark ? "text-white" : "text-ink";
  const body = dark ? "text-white/70" : "text-granite";
  const label = dark ? "text-white/80" : "text-ink";
  const field = dark
    ? "border-white/25 bg-white/5 text-white placeholder-white/40 focus:border-white"
    : "border-ink/20 bg-white text-ink placeholder-granite/60 focus:border-ink";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/subscribers`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!}`,
            Prefer: "return=minimal",
          },
          body: JSON.stringify({ first_name: name, email }),
        },
      );

      if (res.status === 409) {
        setStatus("error");
        setMessage("That email is already subscribed.");
        return;
      }

      if (!res.ok) throw new Error("Supabase error");

      setStatus("success");
      setName("");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("We couldn't add you just now. Check your connection and try again.");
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
            First name
          </label>
          <input
            id={`${id}-name`}
            type="text"
            autoComplete="given-name"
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
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={`w-full rounded-lg border px-4 py-3 outline-none transition-colors ${field}`}
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="mt-1 rounded-full bg-race px-6 py-3 font-bold text-white transition-colors hover:bg-race-dark disabled:opacity-60"
        >
          {status === "loading" ? "Subscribing…" : "Subscribe"}
        </button>

        {status === "error" && message && (
          <p role="alert" className={`text-sm ${dark ? "text-red-300" : "text-race"}`}>
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
