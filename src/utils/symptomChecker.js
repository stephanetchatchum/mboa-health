// Rule-based fallback for when no API key is configured.
const RULES = [
  {
    match: ['fever', 'chills', 'headache'],
    risk: 'Medium',
    explanation: 'Fever with chills and headache can be caused by common infections such as malaria, typhoid, or a viral illness. These are common in many parts of Africa and are usually treatable when caught early.',
    tips: ['Rest and stay hydrated', 'Take your temperature regularly', 'Use a fan or cool cloth if fever is high', 'Avoid self-medicating with antimalarials without testing'],
  },
  {
    match: ['cough', 'chest pain', 'shortness of breath'],
    risk: 'High',
    explanation: 'A cough combined with chest pain or shortness of breath can point to a respiratory infection like pneumonia or, less commonly, something more serious. This combination should not be ignored.',
    tips: ['Avoid strenuous activity', 'Monitor your breathing rate', 'Seek medical attention soon', 'Avoid smoke and dust exposure'],
  },
  {
    match: ['stomach pain', 'nausea', 'diarrhea'],
    risk: 'Medium',
    explanation: 'Stomach pain with nausea can be caused by food poisoning, a stomach bug, or a water-borne illness like typhoid or cholera. Staying hydrated is the most important first step.',
    tips: ['Drink oral rehydration solution or clean water', 'Eat light, bland foods', 'Avoid dairy and oily food temporarily', 'See a doctor if symptoms last more than 2 days'],
  },
  {
    match: ['fatigue', 'dizziness'],
    risk: 'Low',
    explanation: 'Fatigue and dizziness are often linked to dehydration, low blood sugar, anemia, or lack of sleep. They can also be a sign of stress or mild illness.',
    tips: ['Drink water and eat a balanced meal', 'Get extra rest tonight', 'Avoid standing up too quickly', 'Track how long the symptoms last'],
  },
  {
    match: ['rash', 'joint pain', 'fever'],
    risk: 'Medium',
    explanation: 'A rash with joint pain and fever can be associated with viral infections such as dengue fever, which is spread by mosquitoes in tropical regions.',
    tips: ['Avoid mosquito bites — use a net or repellent', 'Rest and monitor your temperature', 'Avoid aspirin-based medication without medical advice', 'Seek care if the rash spreads or worsens'],
  },
  {
    match: ['sore throat', 'cough', 'fever'],
    risk: 'Low',
    explanation: 'A sore throat with cough and mild fever is commonly caused by a viral upper respiratory infection — similar to a common cold or flu.',
    tips: ['Gargle warm salt water', 'Stay hydrated with warm fluids', 'Rest your voice', 'See a doctor if fever lasts more than 3 days'],
  },
];

export function ruleBasedCheck(symptomsText) {
  const text = symptomsText.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const rule of RULES) {
    const score = rule.match.filter((m) => text.includes(m)).length;
    if (score > bestScore) {
      bestScore = score;
      best = rule;
    }
  }
  if (!best || bestScore === 0) {
    return {
      risk: 'Low',
      explanation: "Based on what you've described, there isn't enough detail to point to a specific condition. Many mild symptoms resolve on their own, but it's worth monitoring how you feel over the next day.",
      tips: ['Rest and stay hydrated', 'Track your symptoms and when they started', 'Avoid self-medicating without guidance', 'See a doctor if symptoms worsen or persist'],
      disclaimer: "I'm not a doctor — this is for education only.",
    };
  }
  return {
    risk: best.risk,
    explanation: best.explanation,
    tips: best.tips,
    disclaimer: "I'm not a doctor — this is for education only.",
  };
}

const SYSTEM_PROMPT = `You are a helpful health education assistant for African youth. Based on the symptoms provided, give a clear, simple, non-alarming explanation of possible causes, a risk level of Low, Medium, or High, basic self-care steps, and clear advice on when to see a doctor. Always remind the user you are not a doctor and this is for education only. Keep your response friendly, simple, and under 200 words. Respond ONLY with valid JSON in this exact shape: {"risk": "Low|Medium|High", "explanation": "string", "tips": ["string", "string", "string"], "disclaimer": "string"}`;

// Calls the Anthropic API directly from the browser using a user-supplied API key
// stored locally. For a production deployment, route this through your own backend
// so the API key is never exposed to the client.
export async function aiSymptomCheck(symptomsText, apiKey) {
  if (!apiKey) return ruleBasedCheck(symptomsText);

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 500,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: `Symptoms: ${symptomsText}` }],
      }),
    });

    if (!response.ok) throw new Error('API request failed');
    const data = await response.json();
    const textBlock = data.content.find((c) => c.type === 'text');
    const cleaned = (textBlock?.text || '').replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(cleaned);
    return parsed;
  } catch (err) {
    console.warn('AI symptom check failed, falling back to rule-based:', err);
    return ruleBasedCheck(symptomsText);
  }
}
