"use client";

import { useState, type FormEvent } from "react";

type NewsletterSource = "hero" | "cta";
type SignupStatus = "idle" | "submitting" | "success" | "error";

const DEFAULT_ERROR = "No pudimos registrar tu correo. Intentalo de nuevo.";

function getUtmParams() {
  const params = new URLSearchParams(window.location.search);

  return {
    utmCampaign: params.get("utm_campaign") ?? undefined,
    utmMedium: params.get("utm_medium") ?? undefined,
    utmSource: params.get("utm_source") ?? undefined,
  };
}

export function useNewsletterSignup(source: NewsletterSource) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<SignupStatus>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setStatus("error");
      setMessage("Ingresa un correo electronico valido.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: normalizedEmail,
          source,
          referrerUrl: window.location.href,
          ...getUtmParams(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        throw new Error(data.error ?? DEFAULT_ERROR);
      }

      setEmail(normalizedEmail);
      setStatus("success");
      setMessage(
        data.message ?? "Listo. Revisa tu correo para confirmar tu suscripcion."
      );

      window.fbq?.("track", "Lead", {
        content_name: "Lista de espera PCR",
        content_category: "waitlist_signup",
      });
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : DEFAULT_ERROR);
    }
  };

  return {
    email,
    setEmail,
    message,
    status,
    submitted: status === "success",
    isSubmitting: status === "submitting",
    handleSubmit,
  };
}
