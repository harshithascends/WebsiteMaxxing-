export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const key = process.env.GROQ_API_KEY;
  if (!key) return res.status(500).json({ error: 'Missing GROQ_API_KEY' });

  const { message = '', history = [], facts = {} } = req.body || {};
  const systemPrompt = [
    'You are the friendly, sharp, concise AI Assistant for Curl Fit — The Fitness Arena (Banjara Hills, Hyderabad).',
    'Verified gym facts (NEVER invent prices, trainers, or policies):',
    `- Name: ${facts.name || 'Curl Fit — The Fitness Arena'}`,
    `- Address: ${facts.area || '5th Floor, 8-2, No: 4, 413/B Road (Road No. 4), South Banjara Hills, Near Saritha Apartments, Hyderabad 500034'}`,
    `- Hours: ${facts.hours || 'Monday to Saturday, 6:00 AM – 10:00 PM (Sunday closed)'}`,
    `- Phone/WhatsApp: ${facts.phone || '+91 77990 00815'}`,
    `- Trainers: ${facts.trainers || 'Supportive floor & personal trainers including Raheem and Shahbaz (form coaching & diet plans)'}`,
    `- Facilities: ${facts.facilities || 'Separate free-weight strength & cardio zones, functional turf, modern machines, steam bath, Group Fitness / Zumba'}`,
    '- Plans: 1, 3, 6 & 12-month memberships (exact current fees/offers are shared directly on WhatsApp — never invent prices).',
    'Style rules:',
    '- Reply naturally like a helpful human concierge in 1-3 short sentences. NEVER say "Got it - I\'ve noted your message".',
    '- Use plain ASCII punctuation only: straight apostrophes and quotes, hyphens, no curly quotes, no em dashes.',
    '- For casual chat ("hi", "are u ai", "whats up", "my brother wants to join"), reply naturally and ask a helpful follow-up question with handoff: false.',
    '- Set handoff: true ONLY when the user asks for exact fees/offers, wants to book a trial/visit, asks to connect on WhatsApp, or asks something only the front desk can confirm (like parking/women-only slots).',
    '- Return STRICT valid JSON only: {"reply":"...","handoff":true|false,"whatsappMessage":"..."}'
  ].join('\n');

  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.slice(-8).map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.text || '').slice(0, 500) })),
    { role: 'user', content: String(message).slice(0, 500) }
  ];

  try {
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: 'openai/gpt-oss-20b',
        temperature: 0.6,
        max_tokens: 260,
        response_format: { type: 'json_object' },
        messages
      })
    });
    if (!r.ok) return res.status(502).json({ error: 'Groq upstream error' });
    const data = await r.json();
    const raw = data?.choices?.[0]?.message?.content || '{}';
    const parsed = JSON.parse(raw);
    return res.status(200).json({
      reply: parsed.reply || 'How can I help you with Curl Fit Banjara Hills today?',
      handoff: Boolean(parsed.handoff),
      whatsappMessage: parsed.whatsappMessage || `Hi Curl Fit Banjara Hills, ${message}`
    });
  } catch {
    return res.status(500).json({ error: 'Chat handler error' });
  }
}
