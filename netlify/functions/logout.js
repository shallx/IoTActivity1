exports.handler = async () => {
  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Set-Cookie": "sentricam_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0"
    },
    body: JSON.stringify({ success: true })
  };
};
