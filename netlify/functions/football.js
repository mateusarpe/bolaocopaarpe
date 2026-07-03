const TOKEN = "3d5c24b66c2c44509a5dd93164f0894c";
const BASE = "https://api.football-data.org/v4";

exports.handler = async (event) => {
  const params = event.queryStringParameters || {};
  const path = params.path || "/competitions/WC";
  const forceRefresh = !!params._t;

  try {
    const res = await fetch(`${BASE}${path}`, {
      headers: {
        "X-Auth-Token": TOKEN,
        // Se force refresh, pede dado fresco sem cache
        ...(forceRefresh ? { "Cache-Control": "no-cache, no-store" } : {}),
      }
    });
    const data = await res.json();
    return {
      statusCode: res.status,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        // Netlify não faz cache quando _t está presente
        ...(forceRefresh ? { "Cache-Control": "no-store" } : { "Cache-Control": "public, max-age=60" }),
      },
      body: JSON.stringify(data),
    };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ error: e.message }) };
  }
};
