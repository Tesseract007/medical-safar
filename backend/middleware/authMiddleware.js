const crypto = require("crypto");

/**
 * verifyBearerToken
 *
 * Validates the HMAC-signed bearer token issued by the Next.js
 * /api/auth/token endpoint. Mirrors the signing logic exactly:
 *
 *   token = base64url(JSON payload) + "." + HMAC-SHA256(payload, AUTH_SECRET)
 *
 * On success, attaches `req.user = { email, tier, role }`.
 * On failure, responds with 401.
 */
function verifyBearerToken(req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing or malformed Authorization header." });
  }

  const token = authHeader.slice(7); // strip "Bearer "
  const parts = token.split(".");

  if (parts.length !== 2) {
    return res.status(401).json({ error: "Invalid token format." });
  }

  const [payloadB64, receivedSig] = parts;
  const secret = process.env.AUTH_SECRET;

  if (!secret) {
    console.error("[authMiddleware] AUTH_SECRET is not set.");
    return res.status(500).json({ error: "Server misconfiguration." });
  }

  // Constant-time comparison to prevent timing attacks
  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(payloadB64)
    .digest("base64url");

  const sigMatches = crypto.timingSafeEqual(
    Buffer.from(receivedSig, "base64url"),
    Buffer.from(expectedSig, "base64url")
  );

  if (!sigMatches) {
    return res.status(401).json({ error: "Invalid token signature." });
  }

  // Decode and validate payload
  let payload;
  try {
    payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
  } catch {
    return res.status(401).json({ error: "Malformed token payload." });
  }

  // Check expiry
  if (!payload.exp || Math.floor(Date.now() / 1000) > payload.exp) {
    return res.status(401).json({ error: "Token has expired. Please refresh the page." });
  }

  if (!payload.email) {
    return res.status(401).json({ error: "Token missing required claims." });
  }

  // Attach verified user data to the request for downstream handlers
  req.user = {
    email: payload.email,
    tier: payload.tier ?? "Free",
    role: payload.role ?? "student",
  };

  next();
}

module.exports = { verifyBearerToken };
