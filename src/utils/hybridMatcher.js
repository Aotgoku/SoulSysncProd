import { ref, get } from 'firebase/database';
import { db } from '../firebase';
import { cosineSimilarity, normalizeScore } from './embeddingEngine';

/**
 * Find best matches using hybrid scoring:
 * - Interest overlap (40%)
 * - Semantic similarity from embeddings (60%)
 */
export const findHybridMatches = async (currentUser, onlineUsers, blockedUsers = {}) => {
  if (!currentUser || !onlineUsers || onlineUsers.length === 0) {
    return [];
  }

  // Get current user's embedding
  const userEmbeddingRef = ref(db, `userEmbeddings/${currentUser.id}`);
  const userEmbeddingSnap = await get(userEmbeddingRef);
  const userEmbedding = userEmbeddingSnap.exists() ? userEmbeddingSnap.val().embedding : null;

  // Score each online user
  const scoredUsers = await Promise.all(
    onlineUsers
      .filter(u => !blockedUsers[u.id])
      .map(async (peer) => {
        // Calculate interest overlap score (0-1)
        const commonInterests = peer.interests?.filter(tag => 
          currentUser.interests?.includes(tag)
        ) || [];
        const interestScore = currentUser.interests?.length > 0 
          ? commonInterests.length / currentUser.interests.length 
          : 0;

        // Calculate semantic similarity score (0-1)
        let semanticScore = 0;
        if (userEmbedding) {
          const peerEmbeddingRef = ref(db, `userEmbeddings/${peer.id}`);
          const peerEmbeddingSnap = await get(peerEmbeddingRef);
          if (peerEmbeddingSnap.exists()) {
            const peerEmbedding = peerEmbeddingSnap.val().embedding;
            const cosineSim = cosineSimilarity(userEmbedding, peerEmbedding);
            semanticScore = normalizeScore(cosineSim);
          }
        }

        // Hybrid score: 40% interests, 60% semantic
        const hybridScore = (interestScore * 0.4) + (semanticScore * 0.6);

        return {
          ...peer,
          commonInterests,
          interestScore,
          semanticScore,
          hybridScore,
          matchReason: generateMatchReason(commonInterests, semanticScore)
        };
      })
  );

  // Sort by hybrid score (highest first)
  return scoredUsers.sort((a, b) => b.hybridScore - a.hybridScore);
};

/**
 * Generate human-readable match explanation
 */
const generateMatchReason = (commonInterests, semanticScore) => {
  const reasons = [];
  
  if (commonInterests.length > 0) {
    const interestList = commonInterests.slice(0, 2).join(', ');
    reasons.push(`Shared interests: ${interestList}${commonInterests.length > 2 ? '...' : ''}`);
  }
  
  if (semanticScore > 0.7) {
    reasons.push("Your recent experiences are very similar");
  } else if (semanticScore > 0.5) {
    reasons.push("You've expressed similar feelings");
  }
  
  return reasons.length > 0 ? reasons.join(' • ') : 'Discovered through serendipity';
};
