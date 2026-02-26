import { GEMINI_API_KEY } from '../config/constants';

/**
 * Generate text embeddings using Gemini text-embedding-004 model
 * Uses REST API (same pattern as emotionEngine.js)
 */
export const generateEmbedding = async (text) => {
  if (!text || !text.trim()) {
    console.error('Empty text provided for embedding');
    return null;
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/text-embedding-004:embedContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: {
            parts: [{ text: text }]
          }
        })
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini Embedding API failed: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.embedding && data.embedding.values) {
      return data.embedding.values;
    }
    
    throw new Error('Invalid embedding response format');
  } catch (error) {
    console.error('Embedding generation failed:', error);
    return null;
  }
};

/**
 * Calculate cosine similarity between two embedding vectors
 * Returns value between -1 (opposite) and 1 (identical)
 */
export const cosineSimilarity = (vecA, vecB) => {
  if (!vecA || !vecB || vecA.length !== vecB.length) {
    return 0;
  }
  
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  
  if (normA === 0 || normB === 0) return 0;
  
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
};

/**
 * Normalize cosine similarity from [-1, 1] to [0, 1]
 */
export const normalizeScore = (cosineSim) => {
  return (cosineSim + 1) / 2;
};
