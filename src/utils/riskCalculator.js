// Utility functions that encapsulate PR risk scoring calculations.
function calculateDeploymentScore(factors) {
  let score = 100;

  if (factors.hasConflicts) score -= 35;
  if (factors.linesAdded > 800) score -= 25;
  else if (factors.linesAdded > 400) score -= 15;

  if (factors.filesChanged > 30) score -= 15;
  else if (factors.filesChanged > 15) score -= 8;

  if (!factors.hasDescription) score -= 10;
  if (factors.targetMainBranch) score -= 8;

  if (factors.reviewerCount < 2) score -= 12;
  if (factors.linkedIssueCount === 0) score -= 8;

  return Math.max(0, Math.min(100, Math.round(score)));
}

function calculateRiskLevel(factors) {
  const score = calculateDeploymentScore(factors);

  if (score >= 80) return 'low';
  if (score >= 50) return 'medium';
  return 'high';
}

function estimateFixTime(issueCount) {
  if (issueCount <= 0) return 1;
  return Math.max(1, Math.ceil(issueCount * 2));
}

module.exports = {
  calculateRiskLevel,
  calculateDeploymentScore,
  estimateFixTime
};
