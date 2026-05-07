const SESSION_VALUE = "demo-camera-session-token";

function getCookie(cookieHeader, name) {
  const cookies = String(cookieHeader || "").split(";").map((part) => part.trim());
  for (const cookie of cookies) {
    const [key, ...valueParts] = cookie.split("=");
    if (key === name) return valueParts.join("=");
  }
  return "";
}

exports.handler = async (event) => {
  const session = getCookie(event.headers.cookie || event.headers.Cookie, "sentricam_session");

  if (session === SESSION_VALUE) {
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ authenticated: true, role: "administrator" })
    };
  }

  return {
    statusCode: 401,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ authenticated: false })
  };
};
