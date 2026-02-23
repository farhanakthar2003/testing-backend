// Service that generates deployment risk predictions from PR metadata.
const {
  calculateRiskLevel,
  calculateDeploymentScore,
  estimateFixTime
} = require('../utils/riskCalculator');

function generatePrediction(pr) {
  const factors = {
    hasConflicts: Boolean(pr.hasConflicts),
    linesAdded: Number(pr.linesAdded) || 0,
    filesChanged: Number(pr.filesChanged) || 0,
    hasDescription: Boolean(pr.description && pr.description.trim()),
    targetMainBranch: pr.targetBranch === 'main',
    reviewerCount: Array.isArray(pr.reviewers) ? pr.reviewers.length : 0,
    linkedIssueCount: Array.isArray(pr.linkedIssues) ? pr.linkedIssues.length : 0
  };

  const reasons = [];
  if (factors.hasConflicts) reasons.push('PR has merge conflicts');
  if (factors.linesAdded > 800) reasons.push('Very large code change size');
  if (!factors.hasDescription) reasons.push('PR description is missing');
  if (factors.targetMainBranch) reasons.push('Targets main branch directly');
  if (factors.reviewerCount < 2) reasons.push('Insufficient reviewer coverage');
  if (factors.linkedIssueCount === 0) reasons.push('No linked tracking issues');

  if (reasons.length === 0) {
    reasons.push('No major risk indicators detected');
  }

  const deploymentScore = calculateDeploymentScore(factors);
  const riskLevel = calculateRiskLevel(factors);
  const estimatedFixTimeHours = estimateFixTime(reasons.length);

  return {
    id: `pred_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    prId: pr.id,
    riskLevel,
    deploymentScore,
    estimatedFixTimeHours,
    reasons,
    createdAt: new Date().toISOString()
  };
}

module.exports = {
  generatePrediction
};
