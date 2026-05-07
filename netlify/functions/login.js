const VALID_USERNAME = "admin";
const VALID_PASSWORD = "camera123";
const SESSION_VALUE = "demo-camera-session-token";

function parseFormEncoded(body) {
  const params = new URLSearchParams(body || "");
  return {
    username: params.get("username") || "",
    password: params.get("password") || ""
  };
}

function parseBody(event) {
  const contentType = event.headers["content-type"] || event.headers["Content-Type"] || "";

  if (contentType.includes("application/json")) {
    return JSON.parse(event.body || "{}");
  }

  if (contentType.includes("application/x-www-form-urlencoded")) {
    return parseFormEncoded(event.body);
  }

  try {
    return JSON.parse(event.body || "{}");
  } catch {
    return parseFormEncoded(event.body);
  }
}

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers: {
        "Access-Control-Allow-Origin": event.headers.origin || "*",
        "Access-Control-Allow-Credentials": "true",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "POST, OPTIONS"
      }
    };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ success: false, message: "Method not allowed" })
    };
  }

  let credentials;
  try {
    credentials = parseBody(event);
  } catch {
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ success: false, message: "Invalid request body" })
    };
  }

  const username = String(credentials.username || "").trim();
  const password = String(credentials.password || "");

  if (username === VALID_USERNAME && password === VALID_PASSWORD) {
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Set-Cookie": `sentricam_session=${SESSION_VALUE}; Path=/; HttpOnly; SameSite=Lax; Max-Age=3600`
      },
      body: JSON.stringify({
        success: true,
        message: "Access granted",
        role: "administrator",
        redirect: "/dashboard.html"
      })
    };
  }

  return {
    statusCode: 401,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ success: false, message: "Invalid username or password" })
  };
};
