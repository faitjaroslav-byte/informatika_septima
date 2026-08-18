const encoder = new TextEncoder();

function unauthorized() {
  return new Response("Authentication required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Course materials", charset="UTF-8"',
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

function parseBasicAuth(header) {
  if (!header || !header.startsWith("Basic ")) {
    return null;
  }

  let decoded;

  try {
    decoded = atob(header.slice("Basic ".length));
  } catch {
    return null;
  }
  const separator = decoded.indexOf(":");

  if (separator === -1) {
    return null;
  }

  return {
    username: decoded.slice(0, separator),
    password: decoded.slice(separator + 1),
  };
}

async function hash(value) {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return new Uint8Array(digest);
}

async function safeEqual(left, right) {
  const [leftHash, rightHash] = await Promise.all([hash(left), hash(right)]);
  let diff = 0;

  for (let index = 0; index < leftHash.length; index += 1) {
    diff |= leftHash[index] ^ rightHash[index];
  }

  return diff === 0;
}

export async function onRequest(context) {
  const expectedUser = context.env.BASIC_USER || "";
  const expectedPass = context.env.BASIC_PASS || "";

  if (!expectedUser || !expectedPass) {
    return new Response("Basic authentication is not configured.", {
      status: 503,
      headers: {
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  const credentials = parseBasicAuth(context.request.headers.get("Authorization"));

  if (!credentials) {
    return unauthorized();
  }

  const userMatches = await safeEqual(credentials.username, expectedUser);
  const passMatches = await safeEqual(credentials.password, expectedPass);

  if (!userMatches || !passMatches) {
    return unauthorized();
  }

  const response = await context.next();
  const protectedResponse = new Response(response.body, response);
  protectedResponse.headers.set("X-Robots-Tag", "noindex, nofollow");
  return protectedResponse;
}
