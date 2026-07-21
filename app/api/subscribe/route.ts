const BUTTONDOWN_SUBSCRIBERS_URL =
  "https://api.buttondown.com/v1/subscribers";

type SubscribeRequestBody = {
  email?: unknown;
  source?: unknown;
  referrerUrl?: unknown;
  utmCampaign?: unknown;
  utmMedium?: unknown;
  utmSource?: unknown;
};

type ButtondownPayload = {
  email_address: string;
  tags: string[];
  metadata: {
    source: string;
  };
  ip_address?: string;
  referrer_url?: string;
  utm_campaign?: string;
  utm_medium?: string;
  utm_source?: string;
};

export const runtime = "nodejs";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getOptionalString(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim();
  }

  return request.headers.get("x-real-ip") ?? undefined;
}

function buildButtondownPayload(
  request: Request,
  body: SubscribeRequestBody,
  email: string
): ButtondownPayload {
  const source = getOptionalString(body.source) ?? "website";
  const referrerUrl =
    getOptionalString(body.referrerUrl) ??
    request.headers.get("referer") ??
    undefined;

  return {
    email_address: email,
    tags: ["waitlist", source],
    metadata: {
      source,
    },
    ip_address: getClientIp(request),
    referrer_url: referrerUrl,
    utm_campaign: getOptionalString(body.utmCampaign),
    utm_medium: getOptionalString(body.utmMedium),
    utm_source: getOptionalString(body.utmSource),
  };
}

async function readButtondownError(response: Response) {
  const fallback = "No pudimos registrar tu correo. Intentalo de nuevo.";

  try {
    const data = (await response.json()) as unknown;

    if (typeof data === "object" && data && "detail" in data) {
      const detail = (data as { detail?: unknown }).detail;
      return typeof detail === "string" ? detail : fallback;
    }

    if (typeof data === "object" && data && "email_address" in data) {
      const emailErrors = (data as { email_address?: unknown }).email_address;
      if (Array.isArray(emailErrors) && typeof emailErrors[0] === "string") {
        return emailErrors[0];
      }
    }
  } catch {
    return fallback;
  }

  return fallback;
}

export async function POST(request: Request) {
  const apiKey = process.env.BUTTONDOWN_API_KEY;

  if (!apiKey) {
    return Response.json(
      {
        error:
          "Falta configurar BUTTONDOWN_API_KEY en las variables de entorno.",
      },
      { status: 500 }
    );
  }

  let body: SubscribeRequestBody;

  try {
    body = (await request.json()) as SubscribeRequestBody;
  } catch {
    return Response.json(
      { error: "No pudimos leer la solicitud." },
      { status: 400 }
    );
  }

  const email = getOptionalString(body.email)?.toLowerCase();

  if (!email || !isValidEmail(email)) {
    return Response.json(
      { error: "Ingresa un correo electronico valido." },
      { status: 400 }
    );
  }

  const headers: Record<string, string> = {
    Authorization: `Token ${apiKey}`,
    "Content-Type": "application/json",
    "X-Buttondown-Collision-Behavior": "add",
  };

  if (process.env.BUTTONDOWN_CONTEXT) {
    headers["Buttondown-Context"] = process.env.BUTTONDOWN_CONTEXT;
  }

  let buttondownResponse: Response;

  try {
    buttondownResponse = await fetch(BUTTONDOWN_SUBSCRIBERS_URL, {
      method: "POST",
      headers,
      body: JSON.stringify(buildButtondownPayload(request, body, email)),
    });
  } catch {
    return Response.json(
      { error: "No pudimos conectar con el newsletter. Intentalo mas tarde." },
      { status: 502 }
    );
  }

  if (buttondownResponse.ok || buttondownResponse.status === 409) {
    return Response.json({
      message: "Listo. Revisa tu correo para confirmar tu suscripcion.",
    });
  }

  if (buttondownResponse.status === 429) {
    return Response.json(
      { error: "Recibimos muchas solicitudes. Intentalo mas tarde." },
      { status: 429 }
    );
  }

  if ([401, 403].includes(buttondownResponse.status)) {
    return Response.json(
      { error: "No pudimos conectar con el newsletter. Intentalo mas tarde." },
      { status: 502 }
    );
  }

  return Response.json(
    { error: await readButtondownError(buttondownResponse) },
    { status: 400 }
  );
}
