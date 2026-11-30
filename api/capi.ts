import crypto from "crypto";
import type { IncomingMessage, ServerResponse } from "http";

const META_PIXEL_ID = "1485446383731240";
const META_GRAPH_API_URL = `https://graph.facebook.com/v21.0/${META_PIXEL_ID}/events`;

interface VercelRequest extends IncomingMessage {
  body?: unknown;
  method?: string;
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

export interface CapiRequestUserData {
  email?: string;
  phone?: string;
  fbp?: string;
  fbc?: string;
  client_ip?: string;
  client_user_agent?: string;
}

export interface CapiRequestBody {
  event_name?: string;
  event_id?: string;
  event_time?: number;
  url?: string;
  user_data?: CapiRequestUserData;
  custom_data?: Record<string, unknown>;
}

export interface CapiRequestMeta {
  ip?: string;
  userAgent?: string;
}

export interface CapiForwardResult {
  statusCode: number;
  body: Record<string, unknown>;
}

function sha256Hash(value: string): string {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function normalizeAndHashEmail(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const cleaned = raw.trim().toLowerCase();
  if (!cleaned) return null;
  return sha256Hash(cleaned);
}

function normalizeAndHashPhone(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) return null;
  const digitsOnly = trimmed.replace(/[^0-9]/g, "");
  const normalized = digitsOnly.length > 0 ? digitsOnly : trimmed;
  return sha256Hash(normalized);
}

function sanitizeHttpUrl(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export function extractRequestMeta(req: IncomingMessage): CapiRequestMeta {
  const forwarded = req.headers["x-forwarded-for"];
  let ip: string | undefined;

  if (typeof forwarded === "string" && forwarded.trim()) {
    ip = forwarded.split(",")[0]?.trim();
  } else if (Array.isArray(forwarded) && forwarded.length > 0) {
    ip = forwarded[0]?.split(",")[0]?.trim();
  } else if (typeof req.headers["x-real-ip"] === "string") {
    ip = req.headers["x-real-ip"].trim();
  } else if (req.socket?.remoteAddress) {
    ip = req.socket.remoteAddress;
  }

  const uaHeader = req.headers["user-agent"];
  const userAgent = typeof uaHeader === "string" ? uaHeader.trim() : undefined;

  return { ip, userAgent };
}

export async function forwardMetaCapiEvent(
  rawBody: unknown,
  reqMeta: CapiRequestMeta = {}
): Promise<CapiForwardResult> {
  const token = process.env.META_CAPI_TOKEN?.trim();
  if (!token) {
    return {
      statusCode: 500,
      body: {
        error:
          "META_CAPI_TOKEN is not configured on the server. Add META_CAPI_TOKEN in environment variables."
      }
    };
  }

  let body: CapiRequestBody;
  if (typeof rawBody === "string") {
    try {
      body = JSON.parse(rawBody) as CapiRequestBody;
    } catch {
      return {
        statusCode: 400,
        body: { error: "Invalid JSON in request body." }
      };
    }
  } else if (rawBody && typeof rawBody === "object" && !Array.isArray(rawBody)) {
    body = rawBody as CapiRequestBody;
  } else {
    return {
      statusCode: 400,
      body: { error: "Request body must be a JSON object." }
    };
  }

  const eventName =
    typeof body.event_name === "string" ? body.event_name.trim() : "";
  if (!eventName || eventName.length > 64) {
    return {
      statusCode: 400,
      body: { error: "A valid event_name is required." }
    };
  }

  const eventId =
    typeof body.event_id === "string" && body.event_id.trim()
      ? body.event_id.trim().slice(0, 128)
      : crypto.randomUUID();

  const eventTime =
    typeof body.event_time === "number" &&
    Number.isFinite(body.event_time) &&
    body.event_time > 0
      ? Math.floor(body.event_time)
      : Math.floor(Date.now() / 1000);

  const eventSourceUrl = sanitizeHttpUrl(body.url);

  const inputUserData =
    body.user_data &&
    typeof body.user_data === "object" &&
    !Array.isArray(body.user_data)
      ? body.user_data
      : {};

  const hashedEmail = normalizeAndHashEmail(inputUserData.email);
  const hashedPhone = normalizeAndHashPhone(inputUserData.phone);

  const fbp =
    typeof inputUserData.fbp === "string" && inputUserData.fbp.trim()
      ? inputUserData.fbp.trim().slice(0, 256)
      : undefined;

  const fbc =
    typeof inputUserData.fbc === "string" && inputUserData.fbc.trim()
      ? inputUserData.fbc.trim().slice(0, 256)
      : undefined;

  const clientIpAddress =
    typeof inputUserData.client_ip === "string" && inputUserData.client_ip.trim()
      ? inputUserData.client_ip.trim().slice(0, 128)
      : reqMeta.ip;

  const clientUserAgent =
    typeof inputUserData.client_user_agent === "string" &&
    inputUserData.client_user_agent.trim()
      ? inputUserData.client_user_agent.trim().slice(0, 512)
      : reqMeta.userAgent;

  const metaUserData: Record<string, unknown> = {};
  if (hashedEmail) metaUserData.em = [hashedEmail];
  if (hashedPhone) metaUserData.ph = [hashedPhone];
  if (fbp) metaUserData.fbp = fbp;
  if (fbc) metaUserData.fbc = fbc;
  if (clientIpAddress) metaUserData.client_ip_address = clientIpAddress;
  if (clientUserAgent) metaUserData.client_user_agent = clientUserAgent;

  const eventPayload: Record<string, unknown> = {
    event_name: eventName,
    event_time: eventTime,
    event_id: eventId,
    action_source: "website",
    user_data: metaUserData
  };

  if (eventSourceUrl) {
    eventPayload.event_source_url = eventSourceUrl;
  }

  if (
    body.custom_data &&
    typeof body.custom_data === "object" &&
    !Array.isArray(body.custom_data) &&
    Object.keys(body.custom_data).length > 0
  ) {
    eventPayload.custom_data = body.custom_data;
  }

  try {
    const metaResponse = await fetch(META_GRAPH_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        data: [eventPayload],
        access_token: token
      })
    });

    const metaJson = (await metaResponse.json().catch(() => null)) as
      | Record<string, unknown>
      | null;

    if (!metaResponse.ok) {
      console.error("[Novexa CAPI] Meta Graph API returned error status:", {
        status: metaResponse.status,
        event_name: eventName,
        event_id: eventId
      });
    }

    return {
      statusCode: metaResponse.status,
      body: metaJson ?? {
        error: "Unexpected non-JSON response from Meta Conversions API."
      }
    };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Network error";
    console.error("[Novexa CAPI] Failed to forward event to Meta:", {
      event_name: eventName,
      event_id: eventId,
      message
    });
    return {
      statusCode: 502,
      body: {
        error: "Failed to reach Meta Conversions API."
      }
    };
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept");

  if (req.method === "OPTIONS") {
    return res.status(200).json({ ok: true });
  }

  if (req.method !== "POST") {
    return res.status(405).json({
      error: `Method ${req.method} not allowed. Please use POST.`
    });
  }

  const result = await forwardMetaCapiEvent(req.body, extractRequestMeta(req));
  return res.status(result.statusCode).json(result.body);
}
