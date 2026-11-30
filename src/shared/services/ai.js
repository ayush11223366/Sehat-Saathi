// The private Gemini credential is read only by the Node server.
export async function recommendSpecialist(symptom) {
  const response = await fetch('/api/recommend-specialist', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ symptom }),
  });
  if (!response.ok) throw new Error(`AI service error: ${response.status}`);
  return response.json();
}
