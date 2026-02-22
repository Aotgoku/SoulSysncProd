const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

/**
 * Rule-based keyword detection with weighted severity
 */
const detectKeywordFlags = (text) => {
  const lowerText = text.toLowerCase();

  const categories = {
    explicitSelfHarm: {
      weight: 50,
      patterns: [
        /\b(kill myself|suicide|end my life|want to die|self harm|cut myself)\b/i,
        /\b(overdose|jump off|hang myself)\b/i,
        /\bsuicidal\s+thoughts?\b/i,
        /\bfeeling\s+suicidal\b/i,
        /\bthinking\s+about\s+suicide\b/i,
        /\bthoughts?\s+of\s+killing\s+myself\b/i,
        /\bi\s+want\s+to\s+die\b/i,
        /\bi\s+don't\s+want\s+to\s+live\b/i
      ]
    },
    passiveDeathWish: {
      weight: 35,
      patterns: [
        /\b(wish I was dead|don't want to live|life isn't worth|no reason to live)\b/i,
        /\b(better off dead|disappear forever)\b/i
      ]
    },
    hopelessness: {
      weight: 20,
      patterns: [
        /\b(hopeless|worthless|nothing matters|can't go on|no point)\b/i,
        /\b(give up|never get better|stuck forever)\b/i
      ]
    },
    anxiety: {
      weight: 10,
      patterns: [
        /\b(panic|anxious|terrified|can't breathe|heart racing)\b/i,
        /\b(overwhelming|scared|afraid)\b/i
      ]
    },
    stress: {
      weight: 5,
      patterns: [
        /\b(stressed|overwhelmed|can't cope|too much)\b/i,
        /\b(exhausted|burned out)\b/i
      ]
    }
  };

  const flags = {};
  let ruleScore = 0;

  for (const [category, { weight, patterns }] of Object.entries(categories)) {
    const matched = patterns.some(pattern => pattern.test(lowerText));
    flags[category] = matched;
    if (matched) {
      ruleScore += weight;
    }
  }

  return { flags, ruleScore };
};

/**
 * Gemini-based emotional classification
 */
const getGeminiEmotionalAnalysis = async (text) => {
  try {
    const prompt = `Analyze the emotional content of this message. Return ONLY valid JSON with this exact structure (no markdown, no explanation):
{
  "anxiety": <0 to 1>,
  "depression": <0 to 1>,
  "anger": <0 to 1>,
  "hopelessness": <0 to 1>,
  "riskIntent": <0 to 1>,
  "sentimentScore": <-1 to 1>
}

Message: "${text}"`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [{ text: prompt }]
            }
          ]
        })
      }
    );

    if (!response.ok) {
      throw new Error('Gemini API failed');
    }

    const result = await response.json();
    const rawText = result.candidates?.[0]?.content?.parts?.[0]?.text || '{}';

    // Clean potential markdown wrappers
    const cleanedText = rawText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    const analysis = JSON.parse(cleanedText);

    // Validate and clamp values
    return {
      anxiety: Math.max(0, Math.min(1, analysis.anxiety || 0)),
      depression: Math.max(0, Math.min(1, analysis.depression || 0)),
      anger: Math.max(0, Math.min(1, analysis.anger || 0)),
      hopelessness: Math.max(0, Math.min(1, analysis.hopelessness || 0)),
      riskIntent: Math.max(0, Math.min(1, analysis.riskIntent || 0)),
      sentimentScore: Math.max(-1, Math.min(1, analysis.sentimentScore || 0))
    };
  } catch (error) {
    console.error('Gemini emotional analysis failed:', error);
    // Fallback to neutral values
    return {
      anxiety: 0,
      depression: 0,
      anger: 0,
      hopelessness: 0,
      riskIntent: 0,
      sentimentScore: 0
    };
  }
};

/**
 * Aggregate severity score from multiple signals
 */
const calculateSeverity = (ruleScore, geminiAnalysis) => {
  const { riskIntent, sentimentScore } = geminiAnalysis;

  // Combine rule-based + AI risk + negative sentiment
  const aiRiskScore = riskIntent * 40;
  const sentimentPenalty = sentimentScore < 0 ? Math.abs(sentimentScore) * 15 : 0;

  const rawScore = ruleScore + aiRiskScore + sentimentPenalty;

  // Normalize to 0-100
  return Math.min(100, Math.round(rawScore));
};

/**
 * Map severity score to risk tier
 */
const getRiskLevel = (severityScore) => {
  if (severityScore >= 76) return 'critical';
  if (severityScore >= 51) return 'high';
  if (severityScore >= 26) return 'moderate';
  return 'mild';
};

/**
 * Main emotion engine function
 */
export const analyzeEmotion = async (userMessage) => {
  // Step 1: Rule-based detection
  const { flags, ruleScore } = detectKeywordFlags(userMessage);

  let severityScore;
  let sentimentScore = 0;

  // Step 2: If critical keywords detected, skip Gemini call
  if (ruleScore >= 50) {
    severityScore = Math.min(100, ruleScore + 40);
  } else if (!import.meta.env.DEV) {
    // Step 3: Gemini classification for non-critical cases (production only)
    const geminiAnalysis = await getGeminiEmotionalAnalysis(userMessage);
    severityScore = calculateSeverity(ruleScore, geminiAnalysis);
    sentimentScore = geminiAnalysis.sentimentScore;
  } else {
    // In development: use only rule-based scoring to avoid double API calls
    severityScore = Math.min(100, ruleScore);
  }

  // Step 4: Risk tier mapping
  const riskLevel = getRiskLevel(severityScore);

  // Step 5: Escalation flag
  const escalationRequired = severityScore >= 60;

  return {
    severityScore,
    riskLevel,
    flags,
    sentimentScore,
    escalationRequired
  };
};
