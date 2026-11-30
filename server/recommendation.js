import { doctorList } from '../src/patient/data/doctorList.js';

const endpoint = '/api/recommend-specialist';
const MAX_BODY_BYTES = 8192;

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size <= MAX_BODY_BYTES) chunks.push(chunk);
  }
  if (size > MAX_BODY_BYTES) return { tooLarge: true };
  return { body: Buffer.concat(chunks).toString('utf8') };
}

// Shared by Vite development/preview and the production Node server.
export function createRecommendationHandler({ apiKey, apiUrl, fetchImpl = fetch }) {
  return async (req, res, next = () => sendJson(res, 404, { error: 'Not found.' })) => {
    if (req.url.split('?')[0] !== endpoint) return next();
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return sendJson(res, 405, { error: 'Use POST.' });
    }
    if (!apiKey || !apiUrl) {
      return sendJson(res, 503, { error: 'Configure GEMINI_API_KEY and GEMINI_API_URL on the server.' });
    }
    let input;
    try {
      const { body, tooLarge } = await readBody(req);
      if (tooLarge) return sendJson(res, 413, { error: 'Request body is too large.' });
      input = JSON.parse(body);
    } catch {
      return sendJson(res, 400, { error: 'Send valid JSON.' });
    }
    if (typeof input?.symptom !== 'string' || !input.symptom.trim() || input.symptom.length > 2000) {
      return sendJson(res, 400, { error: 'Provide a symptom of 1 to 2000 characters.' });
    }
    const systemPrompt = "You are an expert medical triaging AI. Your task is to analyze a user's described symptom and recommend the most appropriate medical specialist from a given list. Respond ONLY with the name of the specialist from the list. Do not add any other text or explanation.";
    const userQuery = `Based on the symptom "${input.symptom.trim()}", which of the following specialists should be consulted? List: ${Object.keys(doctorList.en).join(', ')}.`;
    try {
      const upstream = await fetchImpl(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          contents: [{ parts: [{ text: userQuery }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] },
        }),
        signal: AbortSignal.timeout(30000),
      });
      if (!upstream.ok) return sendJson(res, 502, { error: 'AI provider request failed.' });
      const result = await upstream.json();
      // Forward only the response field consumed by the patient app.
      return sendJson(res, 200, { candidates: result.candidates || [] });
    } catch {
      return sendJson(res, 502, { error: 'AI provider is unavailable.' });
    }
  };
}
